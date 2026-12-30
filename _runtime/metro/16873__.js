// === Module 16873: ? ===

// Module 16873
import _mod16864 from "module_16864" /* 16864 */;
import _mod16872 from "module_16872" /* 16872 */;
import _mod16874 from "module_16874" /* 16874 */;
import _mod16875 from "module_16875" /* 16875 */;


export default _mod16864 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16874("Symbol");
  let tmpResultResult = _mod16872(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod16875(tmp3.prototype, Object(arg0));
    const tmpResult = _mod16875;
  }
  return tmpResultResult;
});