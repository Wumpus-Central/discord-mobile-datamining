// === Module 16302: ? ===

// Module 16302
import _mod16271 from "module_16271" /* 16271 */;
import element from "element" /* 16303 */;
import getOwnPropertyDescriptor from "module_16270" /* 16270 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16271(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;