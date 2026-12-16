// === Module 16169: ? ===

// Module 16169
import _mod16162 from "module_16162" /* 16162 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16162(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};