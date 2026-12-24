// === Module 16496: ? ===

// Module 16496
import _mod16497 from "module_16497" /* 16497 */;


export default (arg0, arg1) => {
  if (arg0 instanceof _mod16497) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16497(arg0, arg1);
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