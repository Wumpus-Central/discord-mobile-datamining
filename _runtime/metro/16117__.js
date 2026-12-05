// === Module 16117: ? ===

// Module 16117
import _mod16086 from "module_16086" /* 16086 */;
import element from "element" /* 16118 */;
import getOwnPropertyDescriptor from "module_16085" /* 16085 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16086(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;