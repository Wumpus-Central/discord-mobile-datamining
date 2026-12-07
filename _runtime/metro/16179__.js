// === Module 16179: ? ===

// Module 16179
import _mod16145 from "module_16145" /* 16145 */;
import _mod16166 from "module_16166" /* 16166 */;
import f2 from "f" /* 16180 */;
import _mod16190 from "module_16190" /* 16190 */;
import _mod16191 from "module_16191" /* 16191 */;

let closure_2 = _mod16145([].concat);

export default _mod16166("Reflect", "ownKeys") || (function ownKeys(arg0) {
  const fResult = f2.f(_mod16190(arg0));
  const f = _mod16191.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
});