// === Module 16051: ? ===

// Module 16051
import _mod16017 from "module_16017" /* 16017 */;
import _mod16038 from "module_16038" /* 16038 */;
import f2 from "f" /* 16052 */;
import _mod16062 from "module_16062" /* 16062 */;
import _mod16063 from "module_16063" /* 16063 */;

let closure_2 = _mod16017([].concat);

export default _mod16038("Reflect", "ownKeys") || (function ownKeys(arg0) {
  const fResult = f2.f(_mod16062(arg0));
  const f = _mod16063.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
});