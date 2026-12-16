// === Module 16388: ? ===

// Module 16388
import _mod16379 from "module_16379" /* 16379 */;
import _mod16387 from "module_16387" /* 16387 */;
import _mod16389 from "module_16389" /* 16389 */;
import _mod16390 from "module_16390" /* 16390 */;


export default _mod16379 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16389("Symbol");
  let tmpResultResult = _mod16387(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod16390(tmp3.prototype, Object(arg0));
    const tmpResult = _mod16390;
  }
  return tmpResultResult;
});