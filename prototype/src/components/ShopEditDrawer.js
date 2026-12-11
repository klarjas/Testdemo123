import { LOGO_PRESETS } from "../data/seed.js";
import { icons } from "./icons.js";

export function openShopEditDrawer({ drawer, shop, isMobileSim, onSave }) {
  let draftName = shop.name;
  let draftTagline = shop.tagline || "";
  let draftLogo = shop.logo;

  const form = document.createElement("form");
  form.className = "settings-column";
  form.noValidate = true;

  // Shop Name
  const nameField = document.createElement("div");
  nameField.className = "form-field";
  nameField.innerHTML = `
    <label class="form-label" for="shop-name-input">Shop Name</label>
    <input id="shop-name-input" class="form-input" type="text" maxlength="48" placeholder="e.g. Phsar Fresh & Café" />
    <p class="form-error is-hidden" id="shop-name-error">Please enter a shop name.</p>
  `;
  const nameInput = nameField.querySelector("#shop-name-input");
  const nameError = nameField.querySelector("#shop-name-error");
  nameInput.value = draftName;
  nameInput.addEventListener("input", (e) => {
    draftName = e.target.value;
    if (draftName.trim()) nameError.classList.add("is-hidden");
  });

  // Tagline / Branch
  const taglineField = document.createElement("div");
  taglineField.className = "form-field";
  taglineField.innerHTML = `
    <label class="form-label" for="shop-tagline-input">Branch / Subtitle</label>
    <input id="shop-tagline-input" class="form-input" type="text" maxlength="64" placeholder="e.g. BKK1 Flagship • Phnom Penh" />
  `;
  const taglineInput = taglineField.querySelector("#shop-tagline-input");
  taglineInput.value = draftTagline;
  taglineInput.addEventListener("input", (e) => {
    draftTagline = e.target.value;
  });

  // Logo Upload + Presets
  const logoField = document.createElement("div");
  logoField.className = "form-field";
  logoField.innerHTML = `<span class="form-label">Shop Logo</span>`;

  const uploadRow = document.createElement("div");
  uploadRow.className = "upload-row";
  uploadRow.innerHTML = `
    <img class="upload-row__preview" alt="Selected shop logo preview" />
    <div style="flex: 1; min-width: 0;">
      <div style="font-size: 13px; font-weight: 600;">Upload custom logo</div>
      <div style="font-size: 12px; color: var(--color-text-muted);">PNG, JPG, or SVG</div>
    </div>
    <label class="btn btn--secondary btn--sm">
      ${icons.upload}
      <span>Upload</span>
      <input type="file" accept="image/*" class="sr-only" id="shop-logo-upload" />
    </label>
  `;
  const previewImg = uploadRow.querySelector(".upload-row__preview");
  previewImg.src = draftLogo;

  const presetGrid = document.createElement("div");
  presetGrid.className = "preset-grid";

  const renderPresets = () => {
    presetGrid.innerHTML = "";
    LOGO_PRESETS.forEach((preset) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `preset-tile${draftLogo === preset.src ? " is-selected" : ""}`;
      btn.innerHTML = `
        <img src="${preset.src}" alt="${preset.label}" />
        <span style="font-size: 11px; font-weight: 600;">${preset.label}</span>
      `;
      btn.addEventListener("click", () => {
        draftLogo = preset.src;
        previewImg.src = draftLogo;
        renderPresets();
      });
      presetGrid.appendChild(btn);
    });
  };
  renderPresets();

  const fileInput = uploadRow.querySelector("#shop-logo-upload");
  fileInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        draftLogo = reader.result;
        previewImg.src = draftLogo;
        renderPresets();
      }
    };
    reader.readAsDataURL(file);
  });

  logoField.append(uploadRow, presetGrid);
  form.append(nameField, taglineField, logoField);

  // Footer buttons
  const footer = document.createElement("div");
  footer.style.display = "flex";
  footer.style.gap = "10px";
  footer.style.width = "100%";
  footer.style.justifyContent = "flex-end";

  const cancelBtn = document.createElement("button");
  cancelBtn.type = "button";
  cancelBtn.className = "btn btn--secondary";
  cancelBtn.textContent = "Cancel";
  cancelBtn.addEventListener("click", () => drawer.close());

  const saveBtn = document.createElement("button");
  saveBtn.type = "button";
  saveBtn.className = "btn btn--primary";
  saveBtn.textContent = "Save Shop Info";

  const submit = () => {
    if (!draftName.trim()) {
      nameError.classList.remove("is-hidden");
      nameInput.focus();
      return;
    }
    onSave({
      name: draftName.trim(),
      tagline: draftTagline.trim(),
      logo: draftLogo,
    });
    drawer.close();
  };

  saveBtn.addEventListener("click", submit);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    submit();
  });

  footer.append(cancelBtn, saveBtn);

  drawer.open({
    title: "Edit Shop Identity",
    bodyEl: form,
    footerEl: footer,
    isMobileSim,
  });
}
