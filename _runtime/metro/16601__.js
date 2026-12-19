// === Module 16601: ? ===

// Module 16601
import _mod16580 from "module_16580" /* 16580 */;

const tmp = _mod16580.navigator && _mod16580.navigator.userAgent;
let str = "";
if (tmp) {
  const _String = String;
  str = String(tmp);
}

export default str;