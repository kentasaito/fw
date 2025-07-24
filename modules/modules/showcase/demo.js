import { Drawer } from "../drawer/Drawer.js";
import { TopSheet } from "../topSheet/TopSheet.js";
import { BottomSheet } from "../bottomSheet/BottomSheet.js";

const drawer = new Drawer(document.querySelector("#drawer"));
const topSheet = new TopSheet(document.querySelector("#topSheet"));
const bottomSheet = new BottomSheet(document.querySelector("#bottomSheet"));

document.querySelector("#showDrawer").onclick = () => {
  drawer.show();
};

document.querySelector("#hideDrawer").onclick = () => {
  drawer.hide();
};

document.querySelector("#showTopSheet").onclick = () => {
  topSheet.show();
};

document.querySelector("#hideTopSheet").onclick = () => {
  topSheet.hide();
};

document.querySelector("#showBottomSheet").onclick = () => {
  bottomSheet.show();
};

document.querySelector("#hideBottomSheet").onclick = () => {
  bottomSheet.hide();
};
