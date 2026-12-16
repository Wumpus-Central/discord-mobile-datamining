// === Module 16171: ? ===

// Module 16171
import _mod16164 from "module_16164" /* 16164 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16164(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};