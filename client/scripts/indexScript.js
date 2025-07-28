import { Drawer } from "../../modules/ui/drawer/Drawer.js";
import { TopSheet } from "../../modules/ui/topSheet/TopSheet.js";
import { BottomSheet } from "../../modules/ui/bottomSheet/BottomSheet.js";
import { Dialog } from "../../modules/ui/dialog/Dialog.js";
import { Carousel } from "../../modules/ui/carousel/Carousel.js";

const drawer = new Drawer(document.querySelector("#drawer"));
const topSheet = new TopSheet(document.querySelector("#carousel"));
const bottomSheet = new BottomSheet(document.querySelector("#bottomSheet"));
const dialog = new Dialog(document.querySelector("#dialog"));

document.querySelector("#showDrawer").onclick = () => {
  drawer.show();
};

document.querySelector("#hideDrawer").onclick = () => {
  drawer.hide();
};

document.querySelector("#showTopSheet").onclick = () => {
  topSheet.show(drawer);
};

document.querySelector("#hideBottomSheet").onclick = () => {
  bottomSheet.hide();
};

document.querySelector("#showDialog").onclick = () => {
  dialog.show(bottomSheet);
};

document.querySelector("#hideDialog").onclick = () => {
  dialog.hide();
};

globalThis.addEventListener("pageshow", async () => {
  const items = (await import("../../modules/ui/carousel/items.js")).items;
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
});
