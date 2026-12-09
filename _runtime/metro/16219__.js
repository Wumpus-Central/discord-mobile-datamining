// === Module 16219: ? ===

// Module 16219
import _mod16185 from "module_16185" /* 16185 */;
import _mod16206 from "module_16206" /* 16206 */;
import f2 from "f" /* 16220 */;
import _mod16230 from "module_16230" /* 16230 */;
import _mod16231 from "module_16231" /* 16231 */;

let closure_2 = _mod16185([].concat);

export default _mod16206("Reflect", "ownKeys") || (function ownKeys(arg0) {
  const fResult = f2.f(_mod16230(arg0));
  const f = _mod16231.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
});