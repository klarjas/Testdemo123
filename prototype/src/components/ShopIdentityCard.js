import { icons } from "./icons.js";

export function renderShopIdentityCard({ shop, onEditShop }) {
  const section = document.createElement("section");
  section.className = "card";
  section.setAttribute("aria-label", "Shop Identity");

  const header = document.createElement("div");
  header.className = "card__header";
  header.innerHTML = `
    <div>
      <h2 class="card__title">Shop Identity</h2>
      <p class="card__desc">Displayed on POS register headers, customer receipts, and digital menus.</p>
    </div>
  `;

  const editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.className = "pencil-btn";
  editBtn.id = "edit-shop-btn";
  editBtn.setAttribute("aria-label", "Edit shop logo and name");
  editBtn.innerHTML = `${icons.pencil}<span>Edit</span>`;
  editBtn.addEventListener("click", onEditShop);
  header.appendChild(editBtn);

  const body = document.createElement("div");
  body.className = "card__body";

  const card = document.createElement("div");
  card.className = "shop-card";

  const identity = document.createElement("div");
  identity.className = "shop-card__identity";

  const logoWrap = document.createElement("div");
  logoWrap.className = "shop-card__logo-wrap";
  const logoImg = document.createElement("img");
  logoImg.className = "shop-card__logo";
  logoImg.src = shop.logo;
  logoImg.alt = `${shop.name} logo`;
  logoWrap.appendChild(logoImg);

  const meta = document.createElement("div");
  meta.className = "shop-card__meta";

  const nameEl = document.createElement("h3");
  nameEl.className = "shop-card__name";
  nameEl.textContent = shop.name;

  const taglineEl = document.createElement("p");
  taglineEl.className = "shop-card__tagline";
  taglineEl.textContent = shop.tagline || "No branch subtitle set";

  const badges = document.createElement("div");
  badges.className = "shop-card__badges";
  badges.innerHTML = `
    <span class="pill pill--primary">Active Storefront</span>
    <span class="pill">${shop.currency || "USD / KHR"}</span>
  `;

  meta.append(nameEl, taglineEl, badges);
  identity.append(logoWrap, meta);
  card.append(identity);
  body.appendChild(card);

  section.append(header, body);
  return section;
}
