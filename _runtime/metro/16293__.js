// === Module 16293: ? ===

// Module 16293
import _mod16284 from "module_16284" /* 16284 */;
import _mod16292 from "module_16292" /* 16292 */;
import _mod16294 from "module_16294" /* 16294 */;
import _mod16295 from "module_16295" /* 16295 */;


export default _mod16284 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16294("Symbol");
  let tmpResultResult = _mod16292(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod16295(tmp3.prototype, Object(arg0));
    const tmpResult = _mod16295;
  }
  return tmpResultResult;
});