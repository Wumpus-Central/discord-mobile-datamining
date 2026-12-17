// === Module 16210: ? ===

// Module 16210
import _mod16203 from "module_16203" /* 16203 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16203(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};