// === Module 1310: callBindBasic ===

// Module 1310 (callBindBasic)
import _mod1300 from "module_1300" /* 1300 */;
import _mod1311 from "module_1311" /* 1311 */;
import bind from "bind" /* 1313 */;
import _mod1315 from "module_1315" /* 1315 */;


export default function callBindBasic(items) {
  if (items.length >= 1) {
    if (typeof items[0] === "function") {
      const tmp4 = _mod1311;
      return tmp4(bind, _mod1315, items);
    }
  }
  throw new _mod1300("a function is required");
};