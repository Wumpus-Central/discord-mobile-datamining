// === Module 15548: ? ===

// Module 15548
import _mod15541 from "module_15541" /* 15541 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod15541(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};