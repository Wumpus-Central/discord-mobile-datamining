// === Module 16533: ? ===

// Module 16533
import _mod16526 from "module_16526" /* 16526 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16526(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};