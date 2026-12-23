// === Module 16754: ? ===

// Module 16754
import _mod16720 from "module_16720" /* 16720 */;
import _mod16741 from "module_16741" /* 16741 */;
import f2 from "f" /* 16755 */;
import _mod16765 from "module_16765" /* 16765 */;
import _mod16766 from "module_16766" /* 16766 */;

let closure_2 = _mod16720([].concat);

export default _mod16741("Reflect", "ownKeys") || (function ownKeys(arg0) {
  const fResult = f2.f(_mod16765(arg0));
  const f = _mod16766.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
});