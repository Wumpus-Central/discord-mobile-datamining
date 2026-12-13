// === Module 16076: ? ===

// Module 16076
import _mod16069 from "module_16069" /* 16069 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16069(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};