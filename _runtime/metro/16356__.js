// === Module 16356: ? ===

// Module 16356
import _mod16357 from "module_16357" /* 16357 */;


export default (arg0, arg1) => {
  if (arg0 instanceof _mod16357) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16357(arg0, arg1);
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