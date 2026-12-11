import { CATEGORY_IMAGE_PRESETS } from "../data/seed.js";
import { icons } from "./icons.js";

export function openCategoryEditDrawer({
  drawer,
  category = null,
  isMobileSim,
  onSave,
  onDelete = null,
}) {
  const isNew = !category;
  let draftName = category ? category.name : "";
  let draftImage = category
    ? category.image
    : CATEGORY_IMAGE_PRESETS[0].src;
  let draftSubcategories = category
    ? category.subcategories.map((s) => ({ ...s }))
    : [];
  let editingSubId = null;

  const container = document.createElement("div");
  container.className = "settings-column";

  // 1. Category Name
  const nameField = document.createElement("div");
  nameField.className = "form-field";
  nameField.innerHTML = `
    <label class="form-label" for="cat-name-input">Category Name</label>
    <input id="cat-name-input" class="form-input" type="text" maxlength="40" placeholder="e.g. Cold Drinks" />
    <p class="form-error is-hidden" id="cat-name-error">Category name is required.</p>
  `;
  const nameInput = nameField.querySelector("#cat-name-input");
  const nameError = nameField.querySelector("#cat-name-error");
  nameInput.value = draftName;
  nameInput.addEventListener("input", (e) => {
    draftName = e.target.value;
    if (draftName.trim()) nameError.classList.add("is-hidden");
  });

  // 2. Category Image Management
  const imgField = document.createElement("div");
  imgField.className = "form-field";
  imgField.innerHTML = `<span class="form-label">Category Image</span>`;

  const uploadRow = document.createElement("div");
  uploadRow.className = "upload-row";
  uploadRow.innerHTML = `
    <img class="upload-row__preview" alt="Selected category preview" />
    <div style="flex: 1; min-width: 0;">
      <div style="font-size: 13px; font-weight: 600;">Custom category image</div>
      <div style="font-size: 12px; color: var(--color-text-muted);">Used in Image Custom display style</div>
    </div>
    <label class="btn btn--secondary btn--sm">
      ${icons.upload}
      <span>Upload</span>
      <input type="file" accept="image/*" class="sr-only" id="cat-img-upload" />
    </label>
  `;
  const previewImg = uploadRow.querySelector(".upload-row__preview");
  previewImg.src = draftImage;

  const presetGrid = document.createElement("div");
  presetGrid.className = "preset-grid";

  const renderPresets = () => {
    presetGrid.innerHTML = "";
    CATEGORY_IMAGE_PRESETS.forEach((preset) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `preset-tile${draftImage === preset.src ? " is-selected" : ""}`;
      btn.innerHTML = `
        <img src="${preset.src}" alt="${preset.label}" />
        <span style="font-size: 11px; font-weight: 600;">${preset.label}</span>
      `;
      btn.addEventListener("click", () => {
        draftImage = preset.src;
        previewImg.src = draftImage;
        renderPresets();
      });
      presetGrid.appendChild(btn);
    });
  };
  renderPresets();

  const fileInput = uploadRow.querySelector("#cat-img-upload");
  fileInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        draftImage = reader.result;
        previewImg.src = draftImage;
        renderPresets();
      }
    };
    reader.readAsDataURL(file);
  });

  imgField.append(uploadRow, presetGrid);

  // 3. Subcategory Management
  const subField = document.createElement("div");
  subField.className = "form-field";
  subField.innerHTML = `<span class="form-label">Subcategories (${draftSubcategories.length})</span>`;
  const subLabel = subField.querySelector(".form-label");

  const subAddRow = document.createElement("div");
  subAddRow.className = "subcat-add-row";
  subAddRow.innerHTML = `
    <input id="subcat-add-input" class="form-input" type="text" maxlength="32" placeholder="Add subcategory (e.g. Matcha)" />
    <button type="button" class="btn btn--secondary btn--sm" id="subcat-add-btn">
      ${icons.plus}
      <span>Add</span>
    </button>
  `;
  const subAddInput = subAddRow.querySelector("#subcat-add-input");
  const subAddBtn = subAddRow.querySelector("#subcat-add-btn");

  const subListEl = document.createElement("div");
  subListEl.className = "subcat-list";

  const addSubcategory = () => {
    const val = subAddInput.value.trim();
    if (!val) return;
    draftSubcategories.push({
      id: `sub-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      name: val,
    });
    subAddInput.value = "";
    renderSubcategories();
    subAddInput.focus();
  };

  subAddBtn.addEventListener("click", addSubcategory);
  subAddInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSubcategory();
    }
  });

  const renderSubcategories = () => {
    subLabel.textContent = `Subcategories (${draftSubcategories.length})`;
    subListEl.innerHTML = "";

    if (draftSubcategories.length === 0) {
      const empty = document.createElement("p");
      empty.style.margin = "0";
      empty.style.fontSize = "12px";
      empty.style.color = "var(--color-text-muted)";
      empty.textContent = "No subcategories yet. Add one above.";
      subListEl.appendChild(empty);
      return;
    }

    draftSubcategories.forEach((sub, idx) => {
      const row = document.createElement("div");
      row.className = "subcat-item";

      if (editingSubId === sub.id) {
        const input = document.createElement("input");
        input.type = "text";
        input.className = "form-input";
        input.value = sub.name;
        input.style.padding = "5px 8px";

        const saveSubBtn = document.createElement("button");
        saveSubBtn.type = "button";
        saveSubBtn.className = "icon-btn";
        saveSubBtn.setAttribute("aria-label", "Confirm subcategory name");
        saveSubBtn.innerHTML = icons.check;

        const commitEdit = () => {
          const nextName = input.value.trim();
          if (nextName) {
            sub.name = nextName;
          }
          editingSubId = null;
          renderSubcategories();
        };

        saveSubBtn.addEventListener("click", commitEdit);
        input.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            commitEdit();
          } else if (e.key === "Escape") {
            editingSubId = null;
            renderSubcategories();
          }
        });

        row.append(input, saveSubBtn);
        setTimeout(() => input.focus(), 10);
      } else {
        const nameSpan = document.createElement("span");
        nameSpan.className = "subcat-item__name";
        nameSpan.textContent = sub.name;

        const actions = document.createElement("div");
        actions.className = "subcat-item__actions";

        const upBtn = document.createElement("button");
        upBtn.type = "button";
        upBtn.className = "icon-btn";
        upBtn.disabled = idx === 0;
        upBtn.setAttribute("aria-label", `Move ${sub.name} up`);
        upBtn.innerHTML = icons.arrowUp;
        upBtn.addEventListener("click", () => {
          const [moved] = draftSubcategories.splice(idx, 1);
          draftSubcategories.splice(idx - 1, 0, moved);
          renderSubcategories();
        });

        const downBtn = document.createElement("button");
        downBtn.type = "button";
        downBtn.className = "icon-btn";
        downBtn.disabled = idx === draftSubcategories.length - 1;
        downBtn.setAttribute("aria-label", `Move ${sub.name} down`);
        downBtn.innerHTML = icons.arrowDown;
        downBtn.addEventListener("click", () => {
          const [moved] = draftSubcategories.splice(idx, 1);
          draftSubcategories.splice(idx + 1, 0, moved);
          renderSubcategories();
        });

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "icon-btn";
        editBtn.setAttribute("aria-label", `Edit subcategory ${sub.name}`);
        editBtn.innerHTML = icons.pencil;
        editBtn.addEventListener("click", () => {
          editingSubId = sub.id;
          renderSubcategories();
        });

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "icon-btn icon-btn--danger";
        delBtn.setAttribute("aria-label", `Delete subcategory ${sub.name}`);
        delBtn.innerHTML = icons.trash;
        delBtn.addEventListener("click", () => {
          draftSubcategories = draftSubcategories.filter((s) => s.id !== sub.id);
          renderSubcategories();
        });

        actions.append(upBtn, downBtn, editBtn, delBtn);
        row.append(nameSpan, actions);
      }

      subListEl.appendChild(row);
    });
  };

  renderSubcategories();
  subField.append(subAddRow, subListEl);

  container.append(nameField, imgField, subField);

  // Footer
  const footer = document.createElement("div");
  footer.style.display = "flex";
  footer.style.alignItems = "center";
  footer.style.justifyContent = isNew ? "flex-end" : "space-between";
  footer.style.width = "100%";
  footer.style.gap = "10px";

  if (!isNew && typeof onDelete === "function") {
    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn btn--danger btn--sm";
    deleteBtn.innerHTML = `${icons.trash}<span>Delete</span>`;
    deleteBtn.addEventListener("click", () => {
      onDelete(category.id);
      drawer.close();
    });
    footer.appendChild(deleteBtn);
  }

  const rightGroup = document.createElement("div");
  rightGroup.style.display = "flex";
  rightGroup.style.gap = "10px";

  const cancelBtn = document.createElement("button");
  cancelBtn.type = "button";
  cancelBtn.className = "btn btn--secondary";
  cancelBtn.textContent = "Cancel";
  cancelBtn.addEventListener("click", () => drawer.close());

  const saveBtn = document.createElement("button");
  saveBtn.type = "button";
  saveBtn.className = "btn btn--primary";
  saveBtn.textContent = isNew ? "Create Category" : "Save Changes";
  saveBtn.addEventListener("click", () => {
    if (!draftName.trim()) {
      nameError.classList.remove("is-hidden");
      nameInput.focus();
      return;
    }
    onSave({
      name: draftName.trim(),
      image: draftImage,
      subcategories: draftSubcategories,
    });
    drawer.close();
  });

  rightGroup.append(cancelBtn, saveBtn);
  footer.appendChild(rightGroup);

  drawer.open({
    title: isNew ? "Add Category" : `Edit "${category.name}"`,
    bodyEl: container,
    footerEl: footer,
    isMobileSim,
  });
}
