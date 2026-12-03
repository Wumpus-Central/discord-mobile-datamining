// === Module 15659: ? ===

// Module 15659
import _mod15660 from "module_15660" /* 15660 */;


export default (arg0, arg1) => {
  if (arg0 instanceof _mod15660) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod15660(arg0, arg1);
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