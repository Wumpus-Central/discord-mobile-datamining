// _runtime/metro/16615__.js
import _mod16584 from "16584__.js";
import element from "../16616_element.js";
import getOwnPropertyDescriptor from "16583__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16584(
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
