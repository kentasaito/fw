import { Drawer } from "./Drawer.js";

const drawer = new Drawer(document.querySelector("#drawer"));

document.querySelector("#showDrawer").onclick = () => {
  drawer.show();
};

document.querySelector("#hideDrawer").onclick = () => {
  drawer.hide();
};
