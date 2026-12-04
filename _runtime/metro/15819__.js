// === Module 15819: ? ===

// Module 15819
import _mod15812 from "module_15812" /* 15812 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod15812(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};