// === Module 15783: ? ===

// Module 15783
import _mod15784 from "module_15784" /* 15784 */;


export default (arg0, arg1) => {
  if (arg0 instanceof _mod15784) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod15784(arg0, arg1);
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