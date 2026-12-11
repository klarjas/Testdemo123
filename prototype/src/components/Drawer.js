import { icons } from "./icons.js";

export class Drawer {
  constructor(backdropEl, drawerEl) {
    this.backdropEl = backdropEl;
    this.drawerEl = drawerEl;
    this.lastFocusedEl = null;
    this.onCloseCallback = null;

    this.backdropEl.addEventListener("click", () => this.close());
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && this.isOpen()) {
        this.close();
      }
    });
  }

  isOpen() {
    return this.drawerEl.classList.contains("is-open");
  }

  open({ title, bodyEl, footerEl, isMobileSim = false, onClose = null }) {
    this.lastFocusedEl = document.activeElement;
    this.onCloseCallback = onClose;

    this.drawerEl.innerHTML = "";
    this.drawerEl.classList.toggle("is-mobile-sheet", isMobileSim);

    const header = document.createElement("div");
    header.className = "drawer__header";

    const heading = document.createElement("h2");
    heading.className = "drawer__title";
    heading.id = "drawer-title";
    heading.textContent = title;

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "icon-btn";
    closeBtn.setAttribute("aria-label", "Close drawer");
    closeBtn.innerHTML = icons.close;
    closeBtn.addEventListener("click", () => this.close());

    header.append(heading, closeBtn);

    const body = document.createElement("div");
    body.className = "drawer__body";
    body.appendChild(bodyEl);

    this.drawerEl.append(header, body);

    if (footerEl) {
      const footer = document.createElement("div");
      footer.className = "drawer__footer";
      footer.appendChild(footerEl);
      this.drawerEl.appendChild(footer);
    }

    this.backdropEl.classList.add("is-open");
    this.drawerEl.classList.add("is-open");
    this.drawerEl.setAttribute("aria-hidden", "false");

    const firstInput = body.querySelector("input, button, select");
    if (firstInput) {
      setTimeout(() => firstInput.focus(), 40);
    }
  }

  close() {
    if (!this.isOpen()) return;
    this.backdropEl.classList.remove("is-open");
    this.drawerEl.classList.remove("is-open");
    this.drawerEl.setAttribute("aria-hidden", "true");

    if (typeof this.onCloseCallback === "function") {
      this.onCloseCallback();
      this.onCloseCallback = null;
    }

    if (this.lastFocusedEl && typeof this.lastFocusedEl.focus === "function") {
      this.lastFocusedEl.focus();
    }
  }
}
