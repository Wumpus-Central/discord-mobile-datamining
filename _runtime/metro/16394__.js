// === Module 16394: ? ===

// Module 16394
import _mod16363 from "module_16363" /* 16363 */;
import element from "element" /* 16395 */;
import getOwnPropertyDescriptor from "module_16362" /* 16362 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16363(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;