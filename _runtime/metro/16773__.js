// === Module 16773: ? ===

// Module 16773
import _mod16739 from "module_16739" /* 16739 */;
import _mod16760 from "module_16760" /* 16760 */;
import f2 from "f" /* 16774 */;
import _mod16784 from "module_16784" /* 16784 */;
import _mod16785 from "module_16785" /* 16785 */;

let closure_2 = _mod16739([].concat);

export default _mod16760("Reflect", "ownKeys") || (function ownKeys(arg0) {
  const fResult = f2.f(_mod16784(arg0));
  const f = _mod16785.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
});