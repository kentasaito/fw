import { Drawer } from "../../modules/ui/drawer/Drawer.js";
import { TopSheet } from "../../modules/ui/topSheet/TopSheet.js";
import { BottomSheet } from "../../modules/ui/bottomSheet/BottomSheet.js";
import { Dialog } from "../../modules/ui/dialog/Dialog.js";

const drawer = new Drawer(document.querySelector("#drawer"));
const topSheet = new TopSheet(document.querySelector("#topSheet"));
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

document.querySelector("#hideTopSheet").onclick = () => {
  topSheet.hide();
};

document.querySelector("#showBottomSheet").onclick = () => {
  bottomSheet.show(topSheet);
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
