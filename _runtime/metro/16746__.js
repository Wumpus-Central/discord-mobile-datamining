// _runtime/metro/16746__.js
import _mod16715 from "16715__.js";
import element from "../16747_element.js";
import getOwnPropertyDescriptor from "16714__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16715(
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
