// === Module 16031: ? ===

// Module 16031
import _mod16010 from "module_16010" /* 16010 */;

const tmp = _mod16010.navigator && _mod16010.navigator.userAgent;
let str = "";
if (tmp) {
  const _String = String;
  str = String(tmp);
}

export default str;