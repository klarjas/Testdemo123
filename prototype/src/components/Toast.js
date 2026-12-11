export class ToastManager {
  constructor(container) {
    this.container = container;
    this.timer = null;
  }

  show(message, { actionLabel, onAction, duration = 4000 } = {}) {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    this.container.innerHTML = "";

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");

    const text = document.createElement("span");
    text.textContent = message;
    toast.appendChild(text);

    if (actionLabel && typeof onAction === "function") {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "toast__action";
      btn.textContent = actionLabel;
      btn.addEventListener("click", () => {
        onAction();
        this.clear();
      });
      toast.appendChild(btn);
    }

    this.container.appendChild(toast);
    this.timer = setTimeout(() => this.clear(), duration);
  }

  clear() {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    this.container.innerHTML = "";
  }
}
