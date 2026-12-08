// === Module 5445: ? ===

// Module 5445
import _mod545 from "module_545" /* 545 */;
import object from "object" /* 5446 */;
import _mod5447 from "module_5447" /* 5447 */;


export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!_mod545(arg0)) {
      object(_mod5447(arg0));
    }
    return {};
  }
};