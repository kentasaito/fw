export class Drawer {
  constructor(element) {
    this.element = element;
    void this.element.offsetWidth;
    this.element.style.visibility = "hidden";
    this.element.style.transition = "transform 0.3s ease";
    this.element.style.transform = "translateX(-100%)";
  }

  show() {
    void this.element.offsetWidth;
    this.element.style.visibility = "visible";
    this.element.style.transition = "transform 0.3s ease";
    this.element.style.transform = "translateX(0)";
  }

  hide() {
    void this.element.offsetWidth;
    this.element.style.visibility = "visible";
    this.element.style.transition = "transform 0.3s ease";
    this.element.style.transform = "translateX(-100%)";
  }
}
