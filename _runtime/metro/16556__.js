// === Module 16556: ? ===

// Module 16556
import _mod16557 from "module_16557" /* 16557 */;


export default (arg0, arg1) => {
  if (arg0 instanceof _mod16557) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16557(arg0, arg1);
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