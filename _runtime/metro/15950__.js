// === Module 15950: ? ===

// Module 15950
import _mod15951 from "module_15951" /* 15951 */;


export default (arg0, arg1) => {
  if (arg0 instanceof _mod15951) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod15951(arg0, arg1);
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