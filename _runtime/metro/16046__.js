// _runtime/metro/16046__.js
import _mod16015 from "16015__.js";
import element from "../16047_element.js";
import getOwnPropertyDescriptor from "16014__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16015(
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
