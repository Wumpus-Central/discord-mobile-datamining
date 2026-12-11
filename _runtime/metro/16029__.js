// === Module 16029: ? ===

// Module 16029
import _mod16022 from "module_16022" /* 16022 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16022(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};