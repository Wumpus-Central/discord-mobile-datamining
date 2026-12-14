// === Module 16297: ? ===

// Module 16297
import _mod16288 from "module_16288" /* 16288 */;
import _mod16296 from "module_16296" /* 16296 */;
import _mod16298 from "module_16298" /* 16298 */;
import _mod16299 from "module_16299" /* 16299 */;


export default _mod16288 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16298("Symbol");
  let tmpResultResult = _mod16296(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod16299(tmp3.prototype, Object(arg0));
    const tmpResult = _mod16299;
  }
  return tmpResultResult;
});