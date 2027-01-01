// === Module 16916: ? ===

// Module 16916
import _mod16885 from "module_16885" /* 16885 */;
import element from "element" /* 16917 */;
import getOwnPropertyDescriptor from "module_16884" /* 16884 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16885(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;