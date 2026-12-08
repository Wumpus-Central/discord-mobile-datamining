// _runtime/metro/16186__.js
import _mod16155 from "16155__.js";
import element from "../16187_element.js";
import getOwnPropertyDescriptor from "16154__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16155(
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
