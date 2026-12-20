// === Module 16604: ? ===

// Module 16604
import _mod16583 from "module_16583" /* 16583 */;

const tmp = _mod16583.navigator && _mod16583.navigator.userAgent;
let str = "";
if (tmp) {
  const _String = String;
  str = String(tmp);
}

export default str;