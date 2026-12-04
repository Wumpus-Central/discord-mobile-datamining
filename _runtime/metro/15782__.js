// === Module 15782: ? ===

// Module 15782
import _mod15783 from "module_15783" /* 15783 */;


export default (arg0, arg1) => {
  if (arg0 instanceof _mod15783) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod15783(arg0, arg1);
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