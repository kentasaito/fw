export class Carousel {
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
    this.element.style.transition = "transform 0.3s ease";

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
