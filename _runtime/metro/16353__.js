// === Module 16353: ? ===

// Module 16353
import _mod16354 from "module_16354" /* 16354 */;


export default (arg0, arg1) => {
  if (arg0 instanceof _mod16354) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16354(arg0, arg1);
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