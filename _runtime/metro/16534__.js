// === Module 16534: ? ===

// Module 16534
import _mod16527 from "module_16527" /* 16527 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16527(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};