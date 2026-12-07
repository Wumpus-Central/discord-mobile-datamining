// === Module 15947: ? ===

// Module 15947
import _mod15940 from "module_15940" /* 15940 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod15940(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};