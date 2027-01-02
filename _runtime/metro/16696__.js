// === Module 16696: ? ===

// Module 16696
import _mod16689 from "module_16689" /* 16689 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16689(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};