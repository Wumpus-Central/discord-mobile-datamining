// === Module 16411: ? ===

// Module 16411
import _mod16384 from "module_16384" /* 16384 */;


export default (arg0) => {
  if (_mod16384(arg0)) {
    return arg0;
  } else {
    const tmp5 = new TypeError(String(arg0) + " is not an object");
    throw tmp5;
  }
};