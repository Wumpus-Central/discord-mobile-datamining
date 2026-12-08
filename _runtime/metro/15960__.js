// === Module 15960: ? ===

// Module 15960
import _mod15953 from "module_15953" /* 15953 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod15953(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};