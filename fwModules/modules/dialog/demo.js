import { Dialog } from "./Dialog.js";

const dialog = new Dialog(document.querySelector("#dialog"));

document.querySelector("#showDialog").onclick = () => {
  dialog.show();
};

document.querySelector("#hideDialog").onclick = () => {
  dialog.hide();
};
