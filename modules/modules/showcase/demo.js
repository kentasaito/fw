import { Drawer } from "../drawer/Drawer.js";
import { TopSheet } from "../topSheet/TopSheet.js";

const drawer = new Drawer(document.querySelector("#drawer"));
const topSheet = new TopSheet(document.querySelector("#topSheet"));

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
