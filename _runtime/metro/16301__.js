// === Module 16301: ? ===

// Module 16301
import _mod16270 from "module_16270" /* 16270 */;
import element from "element" /* 16302 */;
import getOwnPropertyDescriptor from "module_16269" /* 16269 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16270(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;