// === Module 16659: ? ===

// Module 16659
import _mod16660 from "module_16660" /* 16660 */;


export default (arg0, arg1) => {
  if (arg0 instanceof _mod16660) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16660(arg0, arg1);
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