// === Module 16738: ? ===

// Module 16738
import _mod16729 from "module_16729" /* 16729 */;
import _mod16737 from "module_16737" /* 16737 */;
import _mod16739 from "module_16739" /* 16739 */;
import _mod16740 from "module_16740" /* 16740 */;


export default _mod16729 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16739("Symbol");
  let tmpResultResult = _mod16737(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod16740(tmp3.prototype, Object(arg0));
    const tmpResult = _mod16740;
  }
  return tmpResultResult;
});