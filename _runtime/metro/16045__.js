// _runtime/metro/16045__.js
import _mod16014 from "16014__.js";
import element from "../16046_element.js";
import getOwnPropertyDescriptor from "16013__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16014(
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
