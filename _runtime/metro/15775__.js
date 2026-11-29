// === Module 15775: ? ===

// Module 15775
import _mod15744 from "module_15744" /* 15744 */;
import element from "element" /* 15776 */;
import getOwnPropertyDescriptor from "module_15743" /* 15743 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod15744(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;