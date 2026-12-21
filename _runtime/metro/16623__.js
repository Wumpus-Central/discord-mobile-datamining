// _runtime/metro/16623__.js
import _mod16592 from "16592__.js";
import element from "../16624_element.js";
import getOwnPropertyDescriptor from "16591__.js";

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16592(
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
