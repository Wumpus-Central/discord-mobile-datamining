// === Module 16542: ? ===

// Module 16542
import _mod16535 from "module_16535" /* 16535 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16535(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};