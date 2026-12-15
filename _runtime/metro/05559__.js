// === Module 5559: ? ===

// Module 5559
import _mod545 from "module_545" /* 545 */;
import object from "object" /* 5560 */;
import _mod5561 from "module_5561" /* 5561 */;


export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!_mod545(arg0)) {
      object(_mod5561(arg0));
    }
    return {};
  }
};