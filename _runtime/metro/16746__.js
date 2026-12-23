// === Module 16746: ? ===

// Module 16746
import _mod16715 from "module_16715" /* 16715 */;
import element from "element" /* 16747 */;
import getOwnPropertyDescriptor from "module_16714" /* 16714 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16715(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;