// === Module 16740: ? ===

// Module 16740
import _mod16731 from "module_16731" /* 16731 */;
import _mod16739 from "module_16739" /* 16739 */;
import _mod16741 from "module_16741" /* 16741 */;
import _mod16742 from "module_16742" /* 16742 */;


export default _mod16731 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16741("Symbol");
  let tmpResultResult = _mod16739(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod16742(tmp3.prototype, Object(arg0));
    const tmpResult = _mod16742;
  }
  return tmpResultResult;
});