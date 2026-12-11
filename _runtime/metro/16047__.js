// === Module 16047: ? ===

// Module 16047
import _mod16040 from "module_16040" /* 16040 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16040(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};