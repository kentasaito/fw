export class Carousel {
  #first() {
    this.first = document.createElement("button");
    this.first.textContent = "First";
    this.first.style.pointerEvents = "auto";
    this.first.onclick = () => {
      const keys = Array.from(this.items.keys());
      const index = keys.indexOf(this.current);
      if (index === -1 || index === 0) return;
      this.set(keys[0]);
      this.element.focus();
    };
    this.backword.append(this.first);
  }

  #prev() {
    this.prev = document.createElement("button");
    this.prev.textContent = "Prev";
    this.prev.style.pointerEvents = "auto";
    this.prev.onclick = () => {
      if (this.busy) return;
      const keys = Array.from(this.items.keys());
      const index = keys.indexOf(this.current);
      if (index === -1 || index === 0) return;
      this.set(keys[index - 1], (item, instances) => {
        instances.prepend(item);
        instances.style.transition = "none";
        instances.style.transform = "translateX(-100%)";
        void instances.offsetWidth;
        instances.ontransitionend = () => {
          instances.style.transition = "none";
          instances.children[1].remove();
          this.busy = false;
          this.element.focus();
        };
        instances.style.transition = "all 0.3s ease";
        instances.style.transform = "translateX(0%)";
        this.busy = true;
      });
    };
    this.backword.append(this.prev);
  }

  #backword() {
    this.backword = document.createElement("div");
    this.backword.style.display = "flex";
    this.backword.style.flexDirection = "column";
    this.#first();
    this.#prev();
    this.overlay.append(this.backword);
  }

  #last() {
    this.last = document.createElement("button");
    this.last.textContent = "Last";
    this.last.style.pointerEvents = "auto";
    this.last.onclick = () => {
      const keys = Array.from(this.items.keys());
      const index = keys.indexOf(this.current);
      if (index === -1 || index === keys.length - 1) return;
      this.set(keys[keys.length - 1]);
      this.element.focus();
    };
  }

  #next() {
    this.forword.append(this.last);
    this.next = document.createElement("button");
    this.next.textContent = "Next";
    this.next.style.pointerEvents = "auto";
    this.next.onclick = () => {
      if (this.busy) return;
      const keys = Array.from(this.items.keys());
      const index = keys.indexOf(this.current);
      if (index === -1 || index === keys.length - 1) return;
      this.set(keys[index + 1], (item, instances) => {
        instances.append(item);
        instances.ontransitionend = () => {
          instances.style.transition = "none";
          instances.style.transform = "translateX(0)";
          instances.children[0].remove();
          this.busy = false;
          this.element.focus();
        };
        instances.style.transition = "all 0.3s ease";
        instances.style.transform = "translateX(-100%)";
        this.busy = true;
      });
    };
    this.forword.append(this.next);
  }

  #forword() {
    this.forword = document.createElement("div");
    this.forword.style.display = "flex";
    this.forword.style.flexDirection = "column";
    this.#last();
    this.#next();
    this.overlay.append(this.forword);
  }

  #overlay() {
    this.overlay = document.createElement("aside");
    this.overlay.classList.add("carouselOverlay");
    this.overlay.style.display = "flex";
    this.overlay.style.pointerEvents = "none";
    this.#backword();
    this.hr = document.createElement("hr");
    this.overlay.append(this.hr);
    this.#forword();
    this.element.append(this.overlay);
  }

  constructor(element, items, renderCallback) {
    this.element = element;
    this.element.tabIndex = 0;
    this.items = items;
    this.renderCallback = renderCallback;

    this.#overlay();
  }

  update() {
    if (this.current === null) {
      this.element.querySelector(".backword").style.visibility = "hidden";
      this.element.querySelector(".forword").style.visibility = "hidden";
      return;
    }
    const keys = Array.from(this.items.keys());
    const index = keys.indexOf(this.current);
    if (index === -1) {
      const item = this.element.querySelector(".items .templates .missing-item")
        .cloneNode(true);
      const instances = this.element.querySelector(".items .instances");

      instances.textContent = "";
      instances.append(item);

      this.current = null;
      this.update();
      return;
    }
    this.backword.style.visibility = (index > 0)
      ? "visible"
      : "hidden";
    this.forword.style.visibility =
      (index < keys.length - 1) ? "visible" : "hidden";
  }

  set(key, callback) {
    const item = this.element.querySelector(".items .templates .item")
      .cloneNode(
        true,
      );
    const data = this.items.get(key);
    if (!data) {
      const item = this.element.querySelector(".items .templates .missing-item")
        .cloneNode(true);
      const instances = this.element.querySelector(".items .instances");

      instances.textContent = "";
      instances.append(item);

      this.current = null;
      this.update();
      return;
    }
    this.renderCallback(item, data);
    const instances = this.element.querySelector(".items .instances");

    if (callback) {
      callback(item, instances);
    } else {
      instances.textContent = "";
      instances.append(item);
    }

    this.current = key;
    this.update();
  }

  clear() {
    const item = this.element.querySelector(".items .templates .no-items")
      .cloneNode(true);
    const instances = this.element.querySelector(".items .instances");

    instances.textContent = "";
    instances.append(item);

    this.current = null;
    this.update();
  }
}
