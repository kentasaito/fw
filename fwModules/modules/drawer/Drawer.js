export class Drawer {
  #handleKeydown() {
    this.element.onkeydown = (e) => {
      if (document.activeElement !== this.element) return;
      if (e.key === "Escape") {
        this.hide();
      }
    };
  }

  #handleSwipeIn() {
    let startX = 0;
    this.element.parentNode.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
    });
    this.element.parentNode.addEventListener("touchend", (e) => {
      const endX = e.changedTouches[0].clientX;
      const diffX = endX - startX;
      if (diffX >= 48) {
        this.show();
      }
    });
  }

  #handleSwipeOut() {
    let startX = 0;
    this.element.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
    });
    this.element.addEventListener("touchend", (e) => {
      const endX = e.changedTouches[0].clientX;
      const diffX = endX - startX;
      if (diffX <= -48) {
        this.hide();
      }
    });
  }

  constructor(element) {
    this.element = element;
    this.element.tabIndex = 0;
    this.element.style.transform = "translateX(-100%)";
    void this.element.offsetWidth;
    this.element.style.transition = "transform 0.3s ease";
    this.element.style.visibility = "visible";

    this.overlay = document.createElement("div");
    this.overlay.classList.add("drawerOverlay");
    this.overlay.style.pointerEvents = "none";
    this.overlay.style.opacity = 0;
    this.overlay.style.transition = "opacity 0.3s ease";
    this.overlay.onclick = () => this.hide();
    this.element.parentNode.insertBefore(this.overlay, this.element);

    this.#handleKeydown();
    this.#handleSwipeOut();
    this.#handleSwipeIn();
  }

  show(parentModal) {
    this.parentModal = parentModal;
    this.element.focus();
    this.element.style.transform = "translateX(0)";

    this.overlay.style.pointerEvents = "auto";
    this.overlay.style.opacity = 1;
  }

  hide() {
    if (this.parentModal) {
      this.parentModal.element.focus();
    } else {
      this.element.blur();
    }
    this.element.style.transform = "translateX(-100%)";

    this.overlay.style.pointerEvents = "none";
    this.overlay.style.opacity = 0;
  }
}
