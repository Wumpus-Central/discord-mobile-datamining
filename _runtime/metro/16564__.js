// === Module 16564: ? ===

// Module 16564
import _mod16530 from "module_16530" /* 16530 */;
import _mod16551 from "module_16551" /* 16551 */;
import f2 from "f" /* 16565 */;
import _mod16575 from "module_16575" /* 16575 */;
import _mod16576 from "module_16576" /* 16576 */;

let closure_2 = _mod16530([].concat);

export default _mod16551("Reflect", "ownKeys") || (function ownKeys(arg0) {
  const fResult = f2.f(_mod16575(arg0));
  const f = _mod16576.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
});