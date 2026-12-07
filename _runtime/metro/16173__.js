// _runtime/metro/16173__.js
import _mod16142 from "16142__.js";
import element from "../16174_element.js";
import getOwnPropertyDescriptor from "16141__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16142(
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
