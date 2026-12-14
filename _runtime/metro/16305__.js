// _runtime/metro/16305__.js
import _mod16274 from "16274__.js";
import element from "../16306_element.js";
import getOwnPropertyDescriptor from "16273__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16274(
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
