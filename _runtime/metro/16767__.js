// _runtime/metro/16767__.js
import _mod16736 from "16736__.js";
import element from "../16768_element.js";
import getOwnPropertyDescriptor from "16735__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16736(
    () =>
      7 !==
      Object.defineProperty(element("div"), "a", {
        get() {
          return 7;
        },
      }).a,
  );
}

export default tmp2;
