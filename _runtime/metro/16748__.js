// === Module 16748: ? ===

// Module 16748
import _mod16717 from "module_16717" /* 16717 */;
import element from "element" /* 16749 */;
import getOwnPropertyDescriptor from "module_16716" /* 16716 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16717(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;