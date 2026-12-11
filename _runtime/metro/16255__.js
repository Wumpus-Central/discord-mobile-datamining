// _runtime/metro/16255__.js
import _mod16224 from "16224__.js";
import element from "../16256_element.js";
import getOwnPropertyDescriptor from "16223__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16224(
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
