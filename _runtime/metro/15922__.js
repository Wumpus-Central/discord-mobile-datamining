// === Module 15922: ? ===

// Module 15922
import _mod15891 from "module_15891" /* 15891 */;
import element from "element" /* 15923 */;
import getOwnPropertyDescriptor from "module_15890" /* 15890 */;

let tmp2 = !getOwnPropertyDescriptor;
if (!getOwnPropertyDescriptor) {
  tmp2 = !_mod15891(() => 7 !== Object.defineProperty(element("div"), "a", {
    get() {
      return 7;
    }
  }).a);
}

export default tmp2;