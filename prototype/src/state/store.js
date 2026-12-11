import { createInitialState } from "../data/seed.js";

const STORAGE_KEY = "phsar_pos_settings_prototype_v1";

function clone(data) {
  return JSON.parse(JSON.stringify(data));
}

function loadSavedState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.shop || !Array.isArray(parsed.categories)) {
      return createInitialState();
    }
    return parsed;
  } catch {
    return createInitialState();
  }
}

class SettingsStore {
  constructor() {
    this.state = loadSavedState();
    this.listeners = new Set();
    this.ui = {
      viewport: "desktop",
      mobileTab: "settings",
      previewCategoryId: this.state.categories[0]?.id || null,
      previewSubcategory: "All",
    };
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  emit() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
    this.listeners.forEach((fn) => fn(this.state, this.ui));
  }

  getState() {
    return this.state;
  }

  getUI() {
    return this.ui;
  }

  setViewport(viewport) {
    this.ui.viewport = viewport;
    this.listeners.forEach((fn) => fn(this.state, this.ui));
  }

  setMobileTab(tab) {
    this.ui.mobileTab = tab;
    this.listeners.forEach((fn) => fn(this.state, this.ui));
  }

  setPreviewFilter(categoryId, subcategory = "All") {
    this.ui.previewCategoryId = categoryId;
    this.ui.previewSubcategory = subcategory;
    this.listeners.forEach((fn) => fn(this.state, this.ui));
  }

  createSnapshot() {
    return clone(this.state);
  }

  restoreSnapshot(snapshot) {
    this.state = clone(snapshot);
    this.ensureValidPreviewCategory();
    this.emit();
  }

  updateShop(patch) {
    this.state = {
      ...this.state,
      shop: { ...this.state.shop, ...patch },
    };
    this.emit();
  }

  setDisplayStyle(displayStyle) {
    this.state = {
      ...this.state,
      displayStyle,
    };
    this.emit();
  }

  addCategory({ name, image, subcategories = [] }) {
    const newCategory = {
      id: `cat-${Date.now()}`,
      name: name.trim(),
      image,
      subcategories: subcategories.map((sub, idx) => ({
        id: sub.id || `sub-${Date.now()}-${idx}`,
        name: sub.name.trim(),
      })),
    };
    this.state = {
      ...this.state,
      categories: [...this.state.categories, newCategory],
    };
    this.ui.previewCategoryId = newCategory.id;
    this.ui.previewSubcategory = "All";
    this.emit();
    return newCategory;
  }

  updateCategory(categoryId, patch) {
    this.state = {
      ...this.state,
      categories: this.state.categories.map((cat) =>
        cat.id === categoryId ? { ...cat, ...patch } : cat
      ),
    };
    this.ensureValidPreviewCategory();
    this.emit();
  }

  deleteCategory(categoryId) {
    this.state = {
      ...this.state,
      categories: this.state.categories.filter((cat) => cat.id !== categoryId),
    };
    this.ensureValidPreviewCategory();
    this.emit();
  }

  reorderCategories(fromIndex, toIndex) {
    if (
      fromIndex === toIndex ||
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= this.state.categories.length ||
      toIndex >= this.state.categories.length
    ) {
      return;
    }
    const next = [...this.state.categories];
    const [moved] = next.splice(fromIndex, 1);
    next.splice(toIndex, 0, moved);
    this.state = {
      ...this.state,
      categories: next,
    };
    this.emit();
  }

  resetToDefaults() {
    this.state = createInitialState();
    this.ui.previewCategoryId = this.state.categories[0]?.id || null;
    this.ui.previewSubcategory = "All";
    this.emit();
  }

  ensureValidPreviewCategory() {
    const exists = this.state.categories.some(
      (cat) => cat.id === this.ui.previewCategoryId
    );
    if (!exists) {
      this.ui.previewCategoryId = this.state.categories[0]?.id || null;
      this.ui.previewSubcategory = "All";
    }
  }
}

export const store = new SettingsStore();
