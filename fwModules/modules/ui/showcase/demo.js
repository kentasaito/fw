import { Drawer } from "../drawer/Drawer.js";
import { TopSheet } from "../topSheet/TopSheet.js";
import { BottomSheet } from "../bottomSheet/BottomSheet.js";
import { Dialog } from "../dialog/Dialog.js";
import { Carousel } from "../carousel/Carousel.js";
import { items } from "../carousel/items.js";

const drawer = new Drawer(document.querySelector("#drawer"));
const topSheet = new TopSheet(document.querySelector("#carousel"));
const bottomSheet = new BottomSheet(document.querySelector("#bottomSheet"));
const dialog = new Dialog(document.querySelector("#dialog"));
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
    element.querySelector(".showBottomSheet").onclick = () => {
      bottomSheet.show(topSheet);
    };
  },
);
carousel.set("0");

document.querySelector("#showDrawer").onclick = () => {
  drawer.show();
};

document.querySelector("#hideDrawer").onclick = () => {
  drawer.hide();
};

document.querySelector("#showTopSheet").onclick = () => {
  topSheet.show(drawer);
};

/*
document.querySelector("#hideTopSheet").onclick = () => {
  topSheet.hide();
};

document.querySelector("#showBottomSheet").onclick = () => {
  bottomSheet.show(topSheet);
};
*/

document.querySelector("#hideBottomSheet").onclick = () => {
  bottomSheet.hide();
};

document.querySelector("#showDialog").onclick = () => {
  dialog.show(bottomSheet);
};

document.querySelector("#hideDialog").onclick = () => {
  dialog.hide();
};
