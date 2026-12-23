// === Module 16521: ? ===

// Module 16521
import _mod16514 from "module_16514" /* 16514 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16514(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};