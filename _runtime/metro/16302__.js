// _runtime/metro/16302__.js
import _mod16271 from "16271__.js";
import element from "../16303_element.js";
import getOwnPropertyDescriptor from "16270__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16271(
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
