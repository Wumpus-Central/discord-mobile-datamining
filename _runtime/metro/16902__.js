// _runtime/metro/16902__.js
import _mod16871 from "16871__.js";
import element from "../16903_element.js";
import getOwnPropertyDescriptor from "16870__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16871(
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
