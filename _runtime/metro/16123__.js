// === Module 16123: ? ===

// Module 16123
import _mod16089 from "module_16089" /* 16089 */;
import _mod16110 from "module_16110" /* 16110 */;
import f2 from "f" /* 16124 */;
import _mod16134 from "module_16134" /* 16134 */;
import _mod16135 from "module_16135" /* 16135 */;

let closure_2 = _mod16089([].concat);

export default _mod16110("Reflect", "ownKeys") || (function ownKeys(arg0) {
  const fResult = f2.f(_mod16134(arg0));
  const f = _mod16135.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
});