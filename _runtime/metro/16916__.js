// _runtime/metro/16916__.js
import _mod16885 from "16885__.js";
import element from "../16917_element.js";
import getOwnPropertyDescriptor from "16884__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16885(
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
