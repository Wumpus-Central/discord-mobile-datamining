// === Module 16046: ? ===

// Module 16046
import _mod16015 from "module_16015" /* 16015 */;
import element from "element" /* 16047 */;
import getOwnPropertyDescriptor from "module_16014" /* 16014 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16015(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;