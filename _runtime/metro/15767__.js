// === Module 15767: ? ===

// Module 15767
import _mod15758 from "module_15758" /* 15758 */;
import _mod15766 from "module_15766" /* 15766 */;
import _mod15768 from "module_15768" /* 15768 */;
import _mod15769 from "module_15769" /* 15769 */;


export default _mod15758 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod15768("Symbol");
  let tmpResultResult = _mod15766(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod15769(tmp3.prototype, Object(arg0));
    const tmpResult = _mod15769;
  }
  return tmpResultResult;
});