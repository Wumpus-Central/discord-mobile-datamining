// === Module 16186: ? ===

// Module 16186
import _mod16155 from "module_16155" /* 16155 */;
import element from "element" /* 16187 */;
import getOwnPropertyDescriptor from "module_16154" /* 16154 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16155(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;