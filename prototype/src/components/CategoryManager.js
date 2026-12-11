import { icons } from "./icons.js";

export function renderCategoryManager({
  categories,
  onAddCategory,
  onEditCategory,
  onDeleteCategory,
  onReorderCategories,
}) {
  const section = document.createElement("section");
  section.className = "card";
  section.setAttribute("aria-label", "Categories & Subcategories");

  const header = document.createElement("div");
  header.className = "card__header";
  header.innerHTML = `
    <div>
      <h2 class="card__title">Categories & Subcategories (${categories.length})</h2>
      <p class="card__desc">Drag to reorder or click the pencil icon to edit images and subcategories.</p>
    </div>
  `;

  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.className = "btn btn--primary btn--sm";
  addBtn.id = "add-category-btn";
  addBtn.innerHTML = `${icons.plus}<span>Add Category</span>`;
  addBtn.addEventListener("click", onAddCategory);
  header.appendChild(addBtn);

  const body = document.createElement("div");
  body.className = "card__body";

  if (categories.length === 0) {
    const empty = document.createElement("div");
    empty.style.textAlign = "center";
    empty.style.padding = "24px 12px";
    empty.style.color = "var(--color-text-muted)";
    empty.innerHTML = `
      <p style="margin: 0 0 12px; font-weight: 600;">No categories configured yet.</p>
    `;
    const emptyAdd = document.createElement("button");
    emptyAdd.type = "button";
    emptyAdd.className = "btn btn--primary btn--sm";
    emptyAdd.textContent = "Create First Category";
    emptyAdd.addEventListener("click", onAddCategory);
    empty.appendChild(emptyAdd);
    body.appendChild(empty);
    section.append(header, body);
    return section;
  }

  const list = document.createElement("div");
  list.className = "category-list";
  let draggedIndex = null;

  categories.forEach((cat, idx) => {
    const row = document.createElement("div");
    row.className = "category-row";
    row.draggable = true;
    row.dataset.categoryId = cat.id;
    row.dataset.index = String(idx);

    row.addEventListener("dragstart", (e) => {
      draggedIndex = idx;
      row.classList.add("is-dragging");
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", String(idx));
    });

    row.addEventListener("dragend", () => {
      draggedIndex = null;
      row.classList.remove("is-dragging");
      list.querySelectorAll(".category-row").forEach((el) => {
        el.classList.remove("is-drag-over");
      });
    });

    row.addEventListener("dragover", (e) => {
      e.preventDefault();
      if (draggedIndex !== null && draggedIndex !== idx) {
        row.classList.add("is-drag-over");
      }
    });

    row.addEventListener("dragleave", () => {
      row.classList.remove("is-drag-over");
    });

    row.addEventListener("drop", (e) => {
      e.preventDefault();
      row.classList.remove("is-drag-over");
      if (draggedIndex !== null && draggedIndex !== idx) {
        onReorderCategories(draggedIndex, idx);
      }
    });

    const left = document.createElement("div");
    left.className = "category-row__left";

    const grip = document.createElement("span");
    grip.className = "drag-handle";
    grip.title = "Drag to reorder";
    grip.innerHTML = icons.grip;

    const thumb = document.createElement("img");
    thumb.className = "category-row__thumb";
    thumb.src = cat.image;
    thumb.alt = `${cat.name} thumbnail`;

    const info = document.createElement("div");
    info.className = "category-row__info";

    const nameLine = document.createElement("div");
    nameLine.className = "category-row__name-line";

    const nameEl = document.createElement("span");
    nameEl.className = "category-row__name";
    nameEl.textContent = cat.name;

    const countPill = document.createElement("span");
    countPill.className = "pill";
    countPill.textContent = `${cat.subcategories.length} sub`;

    nameLine.append(nameEl, countPill);

    const subcatsEl = document.createElement("div");
    subcatsEl.className = "category-row__subcats";
    if (cat.subcategories.length > 0) {
      cat.subcategories.forEach((sub) => {
        const chip = document.createElement("span");
        chip.className = "subcat-chip";
        chip.textContent = sub.name;
        subcatsEl.appendChild(chip);
      });
    } else {
      const noSub = document.createElement("span");
      noSub.style.fontSize = "11px";
      noSub.style.color = "var(--color-text-muted)";
      noSub.textContent = "No subcategories";
      subcatsEl.appendChild(noSub);
    }

    info.append(nameLine, subcatsEl);
    left.append(grip, thumb, info);

    const actions = document.createElement("div");
    actions.className = "category-row__actions";

    const upBtn = document.createElement("button");
    upBtn.type = "button";
    upBtn.className = "icon-btn";
    upBtn.disabled = idx === 0;
    upBtn.setAttribute("aria-label", `Move ${cat.name} up`);
    upBtn.innerHTML = icons.arrowUp;
    upBtn.addEventListener("click", () => onReorderCategories(idx, idx - 1));

    const downBtn = document.createElement("button");
    downBtn.type = "button";
    downBtn.className = "icon-btn";
    downBtn.disabled = idx === categories.length - 1;
    downBtn.setAttribute("aria-label", `Move ${cat.name} down`);
    downBtn.innerHTML = icons.arrowDown;
    downBtn.addEventListener("click", () => onReorderCategories(idx, idx + 1));

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "pencil-btn";
    editBtn.setAttribute("aria-label", `Edit ${cat.name}`);
    editBtn.innerHTML = `${icons.pencil}<span>Edit</span>`;
    editBtn.addEventListener("click", () => onEditCategory(cat.id));

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "icon-btn icon-btn--danger";
    deleteBtn.setAttribute("aria-label", `Delete ${cat.name}`);
    deleteBtn.innerHTML = icons.trash;
    deleteBtn.addEventListener("click", () => onDeleteCategory(cat.id));

    actions.append(upBtn, downBtn, editBtn, deleteBtn);
    row.append(left, actions);
    list.appendChild(row);
  });

  body.appendChild(list);
  section.append(header, body);
  return section;
}
