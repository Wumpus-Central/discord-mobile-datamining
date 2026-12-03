// _runtime/metro/15922__.js
import _mod15891 from "15891__.js";
import element from "../15923_element.js";
import getOwnPropertyDescriptor from "15890__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod15891(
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
