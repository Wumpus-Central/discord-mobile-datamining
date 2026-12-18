// === Module 16550: ? ===

// Module 16550
import _mod16541 from "module_16541" /* 16541 */;
import _mod16549 from "module_16549" /* 16549 */;
import _mod16551 from "module_16551" /* 16551 */;
import _mod16552 from "module_16552" /* 16552 */;


export default _mod16541 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16551("Symbol");
  let tmpResultResult = _mod16549(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod16552(tmp3.prototype, Object(arg0));
    const tmpResult = _mod16552;
  }
  return tmpResultResult;
});