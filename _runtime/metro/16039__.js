// === Module 16039: ? ===

// Module 16039
import _mod16040 from "module_16040" /* 16040 */;


export default (arg0, arg1) => {
  if (arg0 instanceof _mod16040) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16040(arg0, arg1);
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