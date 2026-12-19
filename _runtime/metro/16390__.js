// === Module 16390: ? ===

// Module 16390
import _mod16383 from "module_16383" /* 16383 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16383(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};