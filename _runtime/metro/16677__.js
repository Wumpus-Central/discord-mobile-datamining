// === Module 16677: ? ===

// Module 16677
import _mod16670 from "module_16670" /* 16670 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16670(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};