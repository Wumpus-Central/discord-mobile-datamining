// === Module 16398: ? ===

// Module 16398
import _mod16391 from "module_16391" /* 16391 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16391(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};