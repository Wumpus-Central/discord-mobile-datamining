// === Module 15983: ? ===

// Module 15983
import _mod15949 from "module_15949" /* 15949 */;
import _mod15970 from "module_15970" /* 15970 */;
import f2 from "f" /* 15984 */;
import _mod15994 from "module_15994" /* 15994 */;
import _mod15995 from "module_15995" /* 15995 */;

let closure_2 = _mod15949([].concat);

export default _mod15970("Reflect", "ownKeys") || (function ownKeys(arg0) {
  const fResult = f2.f(_mod15994(arg0));
  const f = _mod15995.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
});