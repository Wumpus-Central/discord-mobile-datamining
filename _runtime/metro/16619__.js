// === Module 16619: ? ===

// Module 16619
import _mod16620 from "module_16620" /* 16620 */;


export default (arg0, arg1) => {
  if (arg0 instanceof _mod16620) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16620(arg0, arg1);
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