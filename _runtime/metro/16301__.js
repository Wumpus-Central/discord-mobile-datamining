// _runtime/metro/16301__.js
import _mod16270 from "16270__.js";
import element from "../16302_element.js";
import getOwnPropertyDescriptor from "16269__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16270(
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
