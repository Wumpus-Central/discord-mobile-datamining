// _runtime/metro/16558__.js
import _mod16527 from "16527__.js";
import element from "../16559_element.js";
import getOwnPropertyDescriptor from "16526__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16527(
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
