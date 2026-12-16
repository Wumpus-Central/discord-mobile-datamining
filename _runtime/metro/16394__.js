// _runtime/metro/16394__.js
import _mod16363 from "16363__.js";
import element from "../16395_element.js";
import getOwnPropertyDescriptor from "16362__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16363(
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
