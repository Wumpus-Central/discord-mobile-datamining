// === Module 15696: ? ===

// Module 15696
import _mod15689 from "module_15689" /* 15689 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod15689(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};