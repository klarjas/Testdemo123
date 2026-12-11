import { DISPLAY_STYLES } from "../data/seed.js";

function getMiniPreviewHtml(styleId) {
  if (styleId === "dropdown") {
    return `
      <div class="mini-dropdown-box">
        <span>Beverages</span>
        <span>▾</span>
      </div>
      <div class="mini-bar" style="width: 72%;"></div>
    `;
  }
  if (styleId === "image-custom") {
    return `
      <div class="mini-img-grid">
        <div class="mini-img-tile mini-img-tile--active"></div>
        <div class="mini-img-tile"></div>
        <div class="mini-img-tile"></div>
      </div>
    `;
  }
  return `
    <div class="mini-bar mini-bar--accent" style="width: 86%;"></div>
    <div class="mini-bar" style="width: 68%;"></div>
    <div class="mini-bar" style="width: 78%;"></div>
  `;
}

export function renderDisplayStyleSelector({ displayStyle, onSelectStyle }) {
  const section = document.createElement("section");
  section.className = "card";
  section.setAttribute("aria-label", "Category Display Style");

  const header = document.createElement("div");
  header.className = "card__header";
  header.innerHTML = `
    <div>
      <h2 class="card__title">Category Display Style</h2>
      <p class="card__desc">Choose how cashiers browse categories on the POS register.</p>
    </div>
  `;

  const body = document.createElement("div");
  body.className = "card__body";

  const grid = document.createElement("div");
  grid.className = "style-grid";
  grid.setAttribute("role", "radiogroup");
  grid.setAttribute("aria-label", "Category display style");

  DISPLAY_STYLES.forEach((style) => {
    const isSelected = displayStyle === style.id;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `style-option${isSelected ? " is-selected" : ""}`;
    btn.dataset.styleId = style.id;
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", String(isSelected));

    btn.innerHTML = `
      <div class="style-option__preview" aria-hidden="true">
        ${getMiniPreviewHtml(style.id)}
      </div>
      <div class="style-option__header">
        <span class="style-option__title">${style.label}</span>
        ${isSelected ? '<span class="pill pill--primary">Active</span>' : ""}
      </div>
      <p class="style-option__desc">${style.description}</p>
    `;

    btn.addEventListener("click", () => onSelectStyle(style.id));
    grid.appendChild(btn);
  });

  body.appendChild(grid);
  section.append(header, body);
  return section;
}
