// === Module 16881: ? ===

// Module 16881
import _mod16850 from "module_16850" /* 16850 */;
import element from "element" /* 16882 */;
import getOwnPropertyDescriptor from "module_16849" /* 16849 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16850(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;