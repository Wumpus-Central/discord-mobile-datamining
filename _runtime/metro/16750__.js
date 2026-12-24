// === Module 16750: ? ===

// Module 16750
import _mod16741 from "module_16741" /* 16741 */;
import _mod16749 from "module_16749" /* 16749 */;
import _mod16751 from "module_16751" /* 16751 */;
import _mod16752 from "module_16752" /* 16752 */;


export default _mod16741 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16751("Symbol");
  let tmpResultResult = _mod16749(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod16752(tmp3.prototype, Object(arg0));
    const tmpResult = _mod16752;
  }
  return tmpResultResult;
});