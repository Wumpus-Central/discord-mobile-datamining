// === Module 16178: ? ===

// Module 16178
import _mod16169 from "module_16169" /* 16169 */;
import _mod16177 from "module_16177" /* 16177 */;
import _mod16179 from "module_16179" /* 16179 */;
import _mod16180 from "module_16180" /* 16180 */;


export default _mod16169 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16179("Symbol");
  let tmpResultResult = _mod16177(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod16180(tmp3.prototype, Object(arg0));
    const tmpResult = _mod16180;
  }
  return tmpResultResult;
});