// === Module 15992: ? ===

// Module 15992
import _mod15993 from "module_15993" /* 15993 */;


export default (arg0, arg1) => {
  if (arg0 instanceof _mod15993) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod15993(arg0, arg1);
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