// === Module 16765: ? ===

// Module 16765
import _mod16731 from "module_16731" /* 16731 */;
import _mod16752 from "module_16752" /* 16752 */;
import f2 from "f" /* 16766 */;
import _mod16776 from "module_16776" /* 16776 */;
import _mod16777 from "module_16777" /* 16777 */;

let closure_2 = _mod16731([].concat);

export default _mod16752("Reflect", "ownKeys") || (function ownKeys(arg0) {
  const fResult = f2.f(_mod16776(arg0));
  const f = _mod16777.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
});