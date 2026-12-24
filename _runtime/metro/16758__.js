// _runtime/metro/16758__.js
import _mod16727 from "16727__.js";
import element from "../16759_element.js";
import getOwnPropertyDescriptor from "16726__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16727(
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
