// === Module 16037: ? ===

// Module 16037
import _mod16028 from "module_16028" /* 16028 */;
import _mod16036 from "module_16036" /* 16036 */;
import _mod16038 from "module_16038" /* 16038 */;
import _mod16039 from "module_16039" /* 16039 */;


export default _mod16028 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16038("Symbol");
  let tmpResultResult = _mod16036(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod16039(tmp3.prototype, Object(arg0));
    const tmpResult = _mod16039;
  }
  return tmpResultResult;
});