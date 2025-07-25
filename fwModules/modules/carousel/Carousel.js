export class Carousel {
  this.data = new Map({
    "0": {name:"Zero"},
    "1": {name:"One"},
    "2": {name:"Two"},
  });
  this.current = "0";
  constructor(element) {
    this.element = element;

    this.overlay = document.createElement("aside");
    this.overlay.classList.add("carouselOverlay");
    this.overlay.style.display = "flex";
    this.overlay.style.pointerEvents = "none";

    this.backword = document.createElement("div");
    this.backword.style.display = "flex";
    this.backword.style.flexDirection = "column";
    this.first = document.createElement("button");
    this.first.textContent = "First";
    this.first.style.pointerEvents = "auto";
    this.first.onclick = () => {
      alert("first");
    };
    this.backword.append(this.first);
    this.prev = document.createElement("button");
    this.prev.textContent = "Prev";
    this.prev.style.pointerEvents = "auto";
    this.prev.onclick = () => {
      alert("prev");
    };
    this.backword.append(this.prev);
    this.overlay.append(this.backword);

    this.hr = document.createElement("hr");
    this.overlay.append(this.hr);

    this.forword = document.createElement("div");
    this.forword.style.display = "flex";
    this.forword.style.flexDirection = "column";
    this.last = document.createElement("button");
    this.last.textContent = "Last";
    this.last.style.pointerEvents = "auto";
    this.last.onclick = () => {
      alert("last");
    };
    this.forword.append(this.last);
    this.next = document.createElement("button");
    this.next.textContent = "Next";
    this.next.style.pointerEvents = "auto";
    this.next.onclick = this.next;
    this.forword.append(this.next);
    this.overlay.append(this.forword);

    this.element.append(this.overlay);
  }

  next() {
    alert("next");
  }
}
