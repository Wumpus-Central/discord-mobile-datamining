// _runtime/metro/16818__.js
import _mod16787 from "16787__.js";
import element from "../16819_element.js";
import getOwnPropertyDescriptor from "16786__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16787(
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
