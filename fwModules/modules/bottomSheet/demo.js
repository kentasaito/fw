import { BottomSheet } from "./BottomSheet.js";

const bottomSheet = new BottomSheet(document.querySelector("#bottomSheet"));

document.querySelector("#showBottomSheet").onclick = () => {
  bottomSheet.show();
};

document.querySelector("#hideBottomSheet").onclick = () => {
  bottomSheet.hide();
};
