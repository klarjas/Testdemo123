import { SAMPLE_PRODUCTS } from "../data/seed.js";

export function renderPosLivePreview({
  state,
  ui,
  onSelectCategory,
  onSelectSubcategory,
}) {
  const { shop, displayStyle, categories } = state;
  const activeCategory =
    categories.find((c) => c.id === ui.previewCategoryId) || categories[0] || null;

  const wrapper = document.createElement("aside");
  wrapper.className = "pos-preview";
  wrapper.setAttribute("aria-label", "Live POS Register Preview");

  // Top live banner
  const banner = document.createElement("div");
  banner.className = "pos-preview__banner";
  banner.innerHTML = `
    <span class="pos-preview__live-dot">Live POS Preview</span>
    <span>Style: ${
      displayStyle === "dropdown"
        ? "Dropdown"
        : displayStyle === "image-custom"
        ? "Image Custom"
        : "List"
    }</span>
  `;

  // Shop header inside POS
  const header = document.createElement("div");
  header.className = "pos-preview__header";
  header.innerHTML = `
    <div class="pos-preview__shop">
      <img class="pos-preview__logo" src="${shop.logo}" alt="${shop.name} POS logo" />
      <div style="min-width: 0;">
        <div class="pos-preview__shop-name"></div>
        <div class="pos-preview__shop-sub"></div>
      </div>
    </div>
    <span class="pill">Register #01</span>
  `;
  header.querySelector(".pos-preview__shop-name").textContent = shop.name;
  header.querySelector(".pos-preview__shop-sub").textContent =
    shop.tagline || "POS Terminal";

  // Body
  const body = document.createElement("div");
  body.className = "pos-preview__body";

  if (categories.length === 0) {
    const empty = document.createElement("p");
    empty.style.margin = "0";
    empty.style.fontSize = "13px";
    empty.style.color = "var(--color-text-muted)";
    empty.textContent = "Add a category to preview the POS register menu.";
    body.appendChild(empty);
    wrapper.append(banner, header, body);
    return wrapper;
  }

  // Render Category Selector based on Display Style
  if (displayStyle === "dropdown") {
    const dropWrap = document.createElement("div");
    dropWrap.className = "pos-dropdown-bar";

    const label = document.createElement("label");
    label.className = "form-label";
    label.setAttribute("for", "pos-preview-select");
    label.textContent = "Category";

    const select = document.createElement("select");
    select.id = "pos-preview-select";
    select.className = "pos-select";
    categories.forEach((cat) => {
      const opt = document.createElement("option");
      opt.value = cat.id;
      opt.textContent = `${cat.name} (${cat.subcategories.length})`;
      opt.selected = activeCategory && cat.id === activeCategory.id;
      select.appendChild(opt);
    });
    select.addEventListener("change", (e) => {
      onSelectCategory(e.target.value);
    });

    dropWrap.append(label, select);
    body.appendChild(dropWrap);
  } else if (displayStyle === "image-custom") {
    const grid = document.createElement("div");
    grid.className = "pos-img-grid";
    categories.forEach((cat) => {
      const isActive = activeCategory && cat.id === activeCategory.id;
      const card = document.createElement("button");
      card.type = "button";
      card.className = `pos-img-card${isActive ? " is-active" : ""}`;
      card.innerHTML = `
        <img class="pos-img-card__img" src="${cat.image}" alt="${cat.name}" />
        <span class="pos-img-card__label"></span>
      `;
      card.querySelector(".pos-img-card__label").textContent = cat.name;
      card.addEventListener("click", () => onSelectCategory(cat.id));
      grid.appendChild(card);
    });
    body.appendChild(grid);
  } else {
    const list = document.createElement("div");
    list.className = "pos-cat-list";
    categories.forEach((cat) => {
      const isActive = activeCategory && cat.id === activeCategory.id;
      const item = document.createElement("button");
      item.type = "button";
      item.className = `pos-cat-list__item${isActive ? " is-active" : ""}`;
      item.innerHTML = `
        <span class="pos-cat-list__name"></span>
        <span class="pill">${cat.subcategories.length} sub</span>
      `;
      item.querySelector(".pos-cat-list__name").textContent = cat.name;
      item.addEventListener("click", () => onSelectCategory(cat.id));
      list.appendChild(item);
    });
    body.appendChild(list);
  }

  // Subcategory filter pills
  if (activeCategory && activeCategory.subcategories.length > 0) {
    const strip = document.createElement("div");
    strip.className = "pos-subcat-strip";

    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = `pos-subcat-pill${
      ui.previewSubcategory === "All" ? " is-active" : ""
    }`;
    allBtn.textContent = "All";
    allBtn.addEventListener("click", () =>
      onSelectSubcategory(activeCategory.id, "All")
    );
    strip.appendChild(allBtn);

    activeCategory.subcategories.forEach((sub) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `pos-subcat-pill${
        ui.previewSubcategory === sub.name ? " is-active" : ""
      }`;
      btn.textContent = sub.name;
      btn.addEventListener("click", () =>
        onSelectSubcategory(activeCategory.id, sub.name)
      );
      strip.appendChild(btn);
    });

    body.appendChild(strip);
  }

  // Matching Sample Products
  const matchingProducts = SAMPLE_PRODUCTS.filter((p) => {
    if (!activeCategory || p.categoryId !== activeCategory.id) return false;
    if (ui.previewSubcategory === "All") return true;
    return p.subcategory === ui.previewSubcategory;
  });

  const displayProducts =
    matchingProducts.length > 0
      ? matchingProducts
      : [
          {
            name: `${activeCategory?.name || "Item"} Special`,
            price: "$2.50",
            subcategory:
              ui.previewSubcategory !== "All"
                ? ui.previewSubcategory
                : activeCategory?.subcategories[0]?.name || "General",
          },
          {
            name: `${activeCategory?.name || "Item"} Classic`,
            price: "$3.20",
            subcategory:
              ui.previewSubcategory !== "All"
                ? ui.previewSubcategory
                : activeCategory?.subcategories[1]?.name || "General",
          },
        ];

  const prodGrid = document.createElement("div");
  prodGrid.className = "pos-products-grid";
  displayProducts.slice(0, 4).forEach((prod) => {
    const tile = document.createElement("div");
    tile.className = "pos-product-tile";
    tile.innerHTML = `
      <span class="pos-product-tile__cat"></span>
      <span class="pos-product-tile__name"></span>
      <span class="pos-product-tile__price"></span>
    `;
    tile.querySelector(".pos-product-tile__cat").textContent = prod.subcategory;
    tile.querySelector(".pos-product-tile__name").textContent = prod.name;
    tile.querySelector(".pos-product-tile__price").textContent = prod.price;
    prodGrid.appendChild(tile);
  });

  body.appendChild(prodGrid);
  wrapper.append(banner, header, body);
  return wrapper;
}
