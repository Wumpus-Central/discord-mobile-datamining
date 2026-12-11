// === Module 16273: ? ===

// Module 16273
import _mod16242 from "module_16242" /* 16242 */;
import element from "element" /* 16274 */;
import getOwnPropertyDescriptor from "module_16241" /* 16241 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16242(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;