// === Module 16759: ? ===

// Module 16759
import _mod16728 from "module_16728" /* 16728 */;
import element from "element" /* 16760 */;
import getOwnPropertyDescriptor from "module_16727" /* 16727 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16728(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;