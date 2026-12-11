// _runtime/metro/16273__.js
import _mod16242 from "16242__.js";
import element from "../16274_element.js";
import getOwnPropertyDescriptor from "16241__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16242(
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
