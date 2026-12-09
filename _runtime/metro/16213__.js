// === Module 16213: ? ===

// Module 16213
import _mod16182 from "module_16182" /* 16182 */;
import element from "element" /* 16214 */;
import getOwnPropertyDescriptor from "module_16181" /* 16181 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16182(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;