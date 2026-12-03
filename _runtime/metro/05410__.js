// === Module 5410: ? ===

// Module 5410
import _mod545 from "module_545" /* 545 */;
import object from "object" /* 5411 */;
import _mod5412 from "module_5412" /* 5412 */;


export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!_mod545(arg0)) {
      object(_mod5412(arg0));
    }
    return {};
  }
};