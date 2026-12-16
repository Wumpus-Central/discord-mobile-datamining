// === Module 16396: ? ===

// Module 16396
import _mod16365 from "module_16365" /* 16365 */;
import element from "element" /* 16397 */;
import getOwnPropertyDescriptor from "module_16364" /* 16364 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16365(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;