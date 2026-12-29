// === Module 16593: ? ===

// Module 16593
import _mod16586 from "module_16586" /* 16586 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16586(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};