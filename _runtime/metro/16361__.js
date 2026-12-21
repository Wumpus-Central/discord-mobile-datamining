// === Module 16361: ? ===

// Module 16361
import _mod16362 from "module_16362" /* 16362 */;


export default (arg0, arg1) => {
  if (arg0 instanceof _mod16362) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16362(arg0, arg1);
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