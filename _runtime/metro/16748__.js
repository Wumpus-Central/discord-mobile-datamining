// _runtime/metro/16748__.js
import _mod16717 from "16717__.js";
import element from "../16749_element.js";
import getOwnPropertyDescriptor from "16716__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16717(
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
