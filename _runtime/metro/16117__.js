// _runtime/metro/16117__.js
import _mod16086 from "16086__.js";
import element from "../16118_element.js";
import getOwnPropertyDescriptor from "16085__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16086(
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
