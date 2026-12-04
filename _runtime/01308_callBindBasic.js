// === Module 1308: callBindBasic ===

// Module 1308 (callBindBasic)
import _mod1298 from "module_1298" /* 1298 */;
import _mod1309 from "module_1309" /* 1309 */;
import bind from "bind" /* 1311 */;
import _mod1313 from "module_1313" /* 1313 */;


export default function callBindBasic(items) {
  if (items.length >= 1) {
    if (typeof items[0] === "function") {
      const tmp4 = _mod1309;
      return tmp4(bind, _mod1313, items);
    }
  }
  throw new _mod1298("a function is required");
};