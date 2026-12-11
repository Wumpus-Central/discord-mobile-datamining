// === Module 16010: ? ===

// Module 16010
import _mod16011 from "module_16011" /* 16011 */;


export default (arg0, arg1) => {
  if (arg0 instanceof _mod16011) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16011(arg0, arg1);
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