// === Module 16610: ? ===

// Module 16610
import _mod16601 from "module_16601" /* 16601 */;
import _mod16609 from "module_16609" /* 16609 */;
import _mod16611 from "module_16611" /* 16611 */;
import _mod16612 from "module_16612" /* 16612 */;


export default _mod16601 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16611("Symbol");
  let tmpResultResult = _mod16609(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod16612(tmp3.prototype, Object(arg0));
    const tmpResult = _mod16612;
  }
  return tmpResultResult;
});