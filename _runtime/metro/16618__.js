// === Module 16618: ? ===

// Module 16618
import _mod16587 from "module_16587" /* 16587 */;
import element from "element" /* 16619 */;
import getOwnPropertyDescriptor from "module_16586" /* 16586 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16587(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;