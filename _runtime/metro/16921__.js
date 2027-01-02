// _runtime/metro/16921__.js
import _mod16890 from "16890__.js";
import element from "../16922_element.js";
import getOwnPropertyDescriptor from "16889__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16890(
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
