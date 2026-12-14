// === Module 16305: ? ===

// Module 16305
import _mod16274 from "module_16274" /* 16274 */;
import element from "element" /* 16306 */;
import getOwnPropertyDescriptor from "module_16273" /* 16273 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16274(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;