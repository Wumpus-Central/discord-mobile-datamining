// === Module 15751: ? ===

// Module 15751
import _mod15744 from "module_15744" /* 15744 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod15744(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};