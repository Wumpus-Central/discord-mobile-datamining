// === Module 16134: ? ===

// Module 16134
import _mod16135 from "module_16135" /* 16135 */;


export default (arg0, arg1) => {
  if (arg0 instanceof _mod16135) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16135(arg0, arg1);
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