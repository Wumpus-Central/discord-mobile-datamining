// === Module 16173: ? ===

// Module 16173
import _mod16142 from "module_16142" /* 16142 */;
import element from "element" /* 16174 */;
import getOwnPropertyDescriptor from "module_16141" /* 16141 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16142(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;