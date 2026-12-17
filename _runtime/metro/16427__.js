// === Module 16427: ? ===

// Module 16427
import _mod16418 from "module_16418" /* 16418 */;
import _mod16426 from "module_16426" /* 16426 */;
import _mod16428 from "module_16428" /* 16428 */;
import _mod16429 from "module_16429" /* 16429 */;


export default _mod16418 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16428("Symbol");
  let tmpResultResult = _mod16426(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod16429(tmp3.prototype, Object(arg0));
    const tmpResult = _mod16429;
  }
  return tmpResultResult;
});