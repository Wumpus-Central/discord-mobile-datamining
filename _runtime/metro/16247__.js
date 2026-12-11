// === Module 16247: ? ===

// Module 16247
import _mod16238 from "module_16238" /* 16238 */;
import _mod16246 from "module_16246" /* 16246 */;
import _mod16248 from "module_16248" /* 16248 */;
import _mod16249 from "module_16249" /* 16249 */;


export default _mod16238 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16248("Symbol");
  let tmpResultResult = _mod16246(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod16249(tmp3.prototype, Object(arg0));
    const tmpResult = _mod16249;
  }
  return tmpResultResult;
});