// _runtime/metro/15775__.js
import _mod15744 from "15744__.js";
import element from "../15776_element.js";
import getOwnPropertyDescriptor from "15743__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod15744(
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
