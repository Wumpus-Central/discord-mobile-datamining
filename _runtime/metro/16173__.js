// === Module 16173: ? ===

// Module 16173
import _mod16174 from "module_16174" /* 16174 */;


export default (arg0, arg1) => {
  if (arg0 instanceof _mod16174) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16174(arg0, arg1);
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