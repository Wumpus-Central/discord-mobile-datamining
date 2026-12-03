// === Module 15977: ? ===

// Module 15977
import _mod15946 from "module_15946" /* 15946 */;
import element from "element" /* 15978 */;
import getOwnPropertyDescriptor from "module_15945" /* 15945 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod15946(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;