// _runtime/metro/16381__.js
import _mod16350 from "16350__.js";
import element from "../16382_element.js";
import getOwnPropertyDescriptor from "16349__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16350(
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
