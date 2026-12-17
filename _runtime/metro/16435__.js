// _runtime/metro/16435__.js
import _mod16404 from "16404__.js";
import element from "../16436_element.js";
import getOwnPropertyDescriptor from "16403__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16404(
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
