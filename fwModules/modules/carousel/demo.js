import { Carousel } from "./Carousel.js";
import { items } from "./items.js";

const carousel = new Carousel(document.querySelector("#carousel"), items, () => {
});
