// === Module 15820: ? ===

// Module 15820
import _mod15813 from "module_15813" /* 15813 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod15813(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};