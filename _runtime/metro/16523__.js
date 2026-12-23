// === Module 16523: ? ===

// Module 16523
import _mod16516 from "module_16516" /* 16516 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16516(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};