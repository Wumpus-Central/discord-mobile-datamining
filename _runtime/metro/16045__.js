// === Module 16045: ? ===

// Module 16045
import _mod16014 from "module_16014" /* 16014 */;
import element from "element" /* 16046 */;
import getOwnPropertyDescriptor from "module_16013" /* 16013 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16014(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;