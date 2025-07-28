import { TopSheet } from "./TopSheet.js";

const topSheet = new TopSheet(document.querySelector("#topSheet"));

document.querySelector("#showTopSheet").onclick = () => {
  topSheet.show();
};

document.querySelector("#hideTopSheet").onclick = () => {
  topSheet.hide();
};
