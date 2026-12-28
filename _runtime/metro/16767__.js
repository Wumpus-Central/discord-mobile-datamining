// === Module 16767: ? ===

// Module 16767
import _mod16736 from "module_16736" /* 16736 */;
import element from "element" /* 16768 */;
import getOwnPropertyDescriptor from "module_16735" /* 16735 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16736(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;