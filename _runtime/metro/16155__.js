// === Module 16155: ? ===

// Module 16155
import _mod16148 from "module_16148" /* 16148 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16148(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};