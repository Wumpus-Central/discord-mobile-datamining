// === Module 16486: ? ===

// Module 16486
import _mod16487 from "module_16487" /* 16487 */;


export default (arg0, arg1) => {
  if (arg0 instanceof _mod16487) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16487(arg0, arg1);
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