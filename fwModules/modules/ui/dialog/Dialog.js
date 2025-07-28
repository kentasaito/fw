export class Dialog {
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
    this.element.style.pointerEvents = "none";
    this.element.style.opacity = "0";
    void this.element.offsetWidth;
    this.element.style.transition = "opacity 0.3s ease";

    this.backdrop = document.createElement("div");
    this.backdrop.classList.add("dialogBackdrop");
    this.backdrop.style.pointerEvents = "none";
    this.backdrop.style.opacity = 0;
    this.backdrop.style.transition = "opacity 0.3s ease";
    this.backdrop.onclick = () => this.hide();
    this.element.parentNode.insertBefore(this.backdrop, this.element);

    this.#handleKeydown();
    this.#handleSwipeOut();
  }

  show(parentModal) {
    this.parentModal = parentModal;
    this.element.focus();
    this.element.style.pointerEvents = "auto";
    this.element.style.opacity = 1;

    this.backdrop.style.pointerEvents = "auto";
    this.backdrop.style.opacity = 1;
  }

  hide() {
    if (this.parentModal) {
      this.parentModal.element.focus();
    } else {
      this.element.blur();
    }
    this.element.style.pointerEvents = "none";
    this.element.style.opacity = 0;

    this.backdrop.style.pointerEvents = "none";
    this.backdrop.style.opacity = 0;
  }
}
