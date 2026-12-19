// === Module 16615: ? ===

// Module 16615
import _mod16584 from "module_16584" /* 16584 */;
import element from "element" /* 16616 */;
import getOwnPropertyDescriptor from "module_16583" /* 16583 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod16584(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;