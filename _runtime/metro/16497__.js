// === Module 16497: ? ===

// Module 16497
import _mod16498 from "module_16498" /* 16498 */;


export default (arg0, arg1) => {
  if (arg0 instanceof _mod16498) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16498(arg0, arg1);
      return tmp8;
    } catch (tmp10) {
      if (tmp) {
        throw tmp10;
      } else {
        return null;
      }
    }
  }
};