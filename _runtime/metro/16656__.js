// === Module 16656: ? ===

// Module 16656
import _mod16649 from "module_16649" /* 16649 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16649(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};