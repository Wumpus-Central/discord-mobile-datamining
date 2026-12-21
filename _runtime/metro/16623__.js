// === Module 16623: ? ===

// Module 16623
import _mod16592 from "module_16592" /* 16592 */;
import element from "element" /* 16624 */;
import getOwnPropertyDescriptor from "module_16591" /* 16591 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16592(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;