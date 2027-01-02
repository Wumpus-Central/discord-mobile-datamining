// === Module 16921: ? ===

// Module 16921
import _mod16890 from "module_16890" /* 16890 */;
import element from "element" /* 16922 */;
import getOwnPropertyDescriptor from "module_16889" /* 16889 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16890(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;