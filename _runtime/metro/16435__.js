// === Module 16435: ? ===

// Module 16435
import _mod16404 from "module_16404" /* 16404 */;
import element from "element" /* 16436 */;
import getOwnPropertyDescriptor from "module_16403" /* 16403 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16404(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;