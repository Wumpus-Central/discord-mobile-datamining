// === Module 16294: ? ===

// Module 16294
import _mod16285 from "module_16285" /* 16285 */;
import _mod16293 from "module_16293" /* 16293 */;
import _mod16295 from "module_16295" /* 16295 */;
import _mod16296 from "module_16296" /* 16296 */;


export default _mod16285 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16295("Symbol");
  let tmpResultResult = _mod16293(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod16296(tmp3.prototype, Object(arg0));
    const tmpResult = _mod16296;
  }
  return tmpResultResult;
});