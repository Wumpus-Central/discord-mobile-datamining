// === Module 16038: ? ===

// Module 16038
import _mod16039 from "module_16039" /* 16039 */;


export default (arg0, arg1) => {
  if (arg0 instanceof _mod16039) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16039(arg0, arg1);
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