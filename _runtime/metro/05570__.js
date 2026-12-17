// === Module 5570: ? ===

// Module 5570
import _mod545 from "module_545" /* 545 */;
import object from "object" /* 5571 */;
import _mod5572 from "module_5572" /* 5572 */;


export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!_mod545(arg0)) {
      object(_mod5572(arg0));
    }
    return {};
  }
};