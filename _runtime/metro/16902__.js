// === Module 16902: ? ===

// Module 16902
import _mod16871 from "module_16871" /* 16871 */;
import element from "element" /* 16903 */;
import getOwnPropertyDescriptor from "module_16870" /* 16870 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16871(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;