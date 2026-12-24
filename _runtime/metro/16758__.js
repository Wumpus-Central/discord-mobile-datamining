// === Module 16758: ? ===

// Module 16758
import _mod16727 from "module_16727" /* 16727 */;
import element from "element" /* 16759 */;
import getOwnPropertyDescriptor from "module_16726" /* 16726 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16727(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;