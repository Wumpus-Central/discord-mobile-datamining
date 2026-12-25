// _runtime/metro/16759__.js
import _mod16728 from "16728__.js";
import element from "../16760_element.js";
import getOwnPropertyDescriptor from "16727__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16728(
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
