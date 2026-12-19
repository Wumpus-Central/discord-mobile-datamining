// === Module 5547: ? ===

// Module 5547
import _mod545 from "module_545" /* 545 */;
import object from "object" /* 5548 */;
import _mod5549 from "module_5549" /* 5549 */;


export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!_mod545(arg0)) {
      object(_mod5549(arg0));
    }
    return {};
  }
};