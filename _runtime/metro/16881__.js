// _runtime/metro/16881__.js
import _mod16850 from "16850__.js";
import element from "../16882_element.js";
import getOwnPropertyDescriptor from "16849__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16850(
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
