// _runtime/metro/16213__.js
import _mod16182 from "16182__.js";
import element from "../16214_element.js";
import getOwnPropertyDescriptor from "16181__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16182(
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
