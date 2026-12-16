// === Module 16132: ? ===

// Module 16132
import _mod16133 from "module_16133" /* 16133 */;


export default (arg0, arg1) => {
  if (arg0 instanceof _mod16133) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16133(arg0, arg1);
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