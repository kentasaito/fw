export class TopSheet {
  #handleKeydown() {
    this.element.onkeydown = (e) => {
      if (document.activeElement !== this.element) return;
      if (e.key === "Escape") {
        this.hide();
      }
    };
  }

  #handleSwipeOut() {
    let startY = 0;
    this.element.addEventListener("touchstart", (e) => {
      startY = e.touches[0].clientY;
    });
    this.element.addEventListener("touchend", (e) => {
      const endY = e.changedTouches[0].clientY;
      const diffY = endY - startY;
      if (diffY <= -48) {
        this.hide();
      }
    });
  }

  constructor(element) {
    this.element = element;
    this.element.tabIndex = 0;
    this.element.style.transform = "translateY(-100%)";
    void this.element.offsetWidth;
    this.element.style.transition = "transform 0.3s ease";
    this.element.style.visibility = "visible";

    this.overlay = document.createElement("div");
    this.overlay.classList.add("topSheetOverlay");
    this.overlay.style.pointerEvents = "none";
    this.overlay.style.opacity = 0;
    this.overlay.style.transition = "opacity 0.3s ease";
    this.overlay.onclick = () => this.hide();
    this.element.parentNode.insertBefore(this.overlay, this.element);

    this.#handleKeydown();
    this.#handleSwipeOut();
  }

  show(parentModal) {
    this.parentModal = parentModal;
    this.element.focus();
    this.element.style.transform = "translateY(0)";

    this.overlay.style.pointerEvents = "auto";
    this.overlay.style.opacity = 1;
  }

  hide() {
    if (this.parentModal) {
      this.parentModal.element.focus();
    } else {
      this.element.blur();
    }
    this.element.style.transform = "translateY(-100%)";

    this.overlay.style.pointerEvents = "none";
    this.overlay.style.opacity = 0;
  }
}
