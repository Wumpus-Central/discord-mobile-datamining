// === Module 16381: ? ===

// Module 16381
import _mod16350 from "module_16350" /* 16350 */;
import element from "element" /* 16382 */;
import getOwnPropertyDescriptor from "module_16349" /* 16349 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16350(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;