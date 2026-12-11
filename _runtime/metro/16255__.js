// === Module 16255: ? ===

// Module 16255
import _mod16224 from "module_16224" /* 16224 */;
import element from "element" /* 16256 */;
import getOwnPropertyDescriptor from "module_16223" /* 16223 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16224(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;