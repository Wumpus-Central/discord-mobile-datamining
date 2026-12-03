// _runtime/metro/15977__.js
import _mod15946 from "15946__.js";
import element from "../15978_element.js";
import getOwnPropertyDescriptor from "15945__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod15946(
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
