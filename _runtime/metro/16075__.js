// === Module 16075: ? ===

// Module 16075
import _mod16068 from "module_16068" /* 16068 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16068(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};