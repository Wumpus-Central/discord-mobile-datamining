// === Module 16484: ? ===

// Module 16484
import _mod16485 from "module_16485" /* 16485 */;


export default (arg0, arg1) => {
  if (arg0 instanceof _mod16485) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16485(arg0, arg1);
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