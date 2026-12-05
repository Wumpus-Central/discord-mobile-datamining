// === Module 16109: ? ===

// Module 16109
import _mod16100 from "module_16100" /* 16100 */;
import _mod16108 from "module_16108" /* 16108 */;
import _mod16110 from "module_16110" /* 16110 */;
import _mod16111 from "module_16111" /* 16111 */;


export default _mod16100 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16110("Symbol");
  let tmpResultResult = _mod16108(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod16111(tmp3.prototype, Object(arg0));
    const tmpResult = _mod16111;
  }
  return tmpResultResult;
});