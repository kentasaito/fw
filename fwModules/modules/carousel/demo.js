import { Carousel } from "./Carousel.js";
import { items } from "./items.js";

const carousel = new Carousel(
  document.querySelector("#carousel"),
  items,
  (element, data) => {
    element.querySelector(".image").setAttribute(
      "src",
      data.image,
    );
    element.querySelector(".name").textContent = data.name;
    element.querySelector(".quote").textContent = data.quote;
  },
);
carousel.set("0");
