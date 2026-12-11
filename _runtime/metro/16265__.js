// === Module 16265: ? ===

// Module 16265
import _mod16256 from "module_16256" /* 16256 */;
import _mod16264 from "module_16264" /* 16264 */;
import _mod16266 from "module_16266" /* 16266 */;
import _mod16267 from "module_16267" /* 16267 */;


export default _mod16256 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16266("Symbol");
  let tmpResultResult = _mod16264(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod16267(tmp3.prototype, Object(arg0));
    const tmpResult = _mod16267;
  }
  return tmpResultResult;
});