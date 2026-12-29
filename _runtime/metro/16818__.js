// === Module 16818: ? ===

// Module 16818
import _mod16787 from "module_16787" /* 16787 */;
import element from "element" /* 16819 */;
import getOwnPropertyDescriptor from "module_16786" /* 16786 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16787(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;