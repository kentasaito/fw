export class Carousel {
  constructor(element) {
    this.element = element;
return;
    this.overlay = document.createElement("div");
    this.overlay.classList.add("overlay");
    this.overlay.classList.add("carouselOverlay");
    this.overlay.style.pointerEvents = "none";
    this.element.append(this.overlay);
  }
}
