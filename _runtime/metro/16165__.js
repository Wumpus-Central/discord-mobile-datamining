// === Module 16165: ? ===

// Module 16165
import _mod16156 from "module_16156" /* 16156 */;
import _mod16164 from "module_16164" /* 16164 */;
import _mod16166 from "module_16166" /* 16166 */;
import _mod16167 from "module_16167" /* 16167 */;


export default _mod16156 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16166("Symbol");
  let tmpResultResult = _mod16164(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod16167(tmp3.prototype, Object(arg0));
    const tmpResult = _mod16167;
  }
  return tmpResultResult;
});