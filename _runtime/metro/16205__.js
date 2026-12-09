// === Module 16205: ? ===

// Module 16205
import _mod16196 from "module_16196" /* 16196 */;
import _mod16204 from "module_16204" /* 16204 */;
import _mod16206 from "module_16206" /* 16206 */;
import _mod16207 from "module_16207" /* 16207 */;


export default _mod16196 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16206("Symbol");
  let tmpResultResult = _mod16204(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod16207(tmp3.prototype, Object(arg0));
    const tmpResult = _mod16207;
  }
  return tmpResultResult;
});