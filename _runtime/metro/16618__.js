// _runtime/metro/16618__.js
import _mod16587 from "16587__.js";
import element from "../16619_element.js";
import getOwnPropertyDescriptor from "16586__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16587(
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
