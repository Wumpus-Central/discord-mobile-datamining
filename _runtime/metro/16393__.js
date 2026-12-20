// === Module 16393: ? ===

// Module 16393
import _mod16386 from "module_16386" /* 16386 */;


export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16386(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};