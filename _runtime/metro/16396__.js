// _runtime/metro/16396__.js
import _mod16365 from "16365__.js";
import element from "../16397_element.js";
import getOwnPropertyDescriptor from "16364__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16365(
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
