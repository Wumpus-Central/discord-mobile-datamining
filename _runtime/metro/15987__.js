// === Module 15987: ? ===

// Module 15987
import _mod15980 from "module_15980" /* 15980 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod15980(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};