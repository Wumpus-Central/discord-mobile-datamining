// === Module 16558: ? ===

// Module 16558
import _mod16527 from "module_16527" /* 16527 */;
import element from "element" /* 16559 */;
import getOwnPropertyDescriptor from "module_16526" /* 16526 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16527(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;