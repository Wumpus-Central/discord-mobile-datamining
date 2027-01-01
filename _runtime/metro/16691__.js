// === Module 16691: ? ===

// Module 16691
import _mod16684 from "module_16684" /* 16684 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16684(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};