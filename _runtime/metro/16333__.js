// === Module 16333: ? ===

// Module 16333
import _mod16326 from "module_16326" /* 16326 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16326(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};