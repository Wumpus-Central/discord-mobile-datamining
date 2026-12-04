// === Module 16038: ? ===

// Module 16038
import _mod16029 from "module_16029" /* 16029 */;
import _mod16037 from "module_16037" /* 16037 */;
import _mod16039 from "module_16039" /* 16039 */;
import _mod16040 from "module_16040" /* 16040 */;


export default _mod16029 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16039("Symbol");
  let tmpResultResult = _mod16037(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod16040(tmp3.prototype, Object(arg0));
    const tmpResult = _mod16040;
  }
  return tmpResultResult;
});