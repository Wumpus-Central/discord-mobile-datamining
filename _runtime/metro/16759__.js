// === Module 16759: ? ===

// Module 16759
import _mod16750 from "module_16750" /* 16750 */;
import _mod16758 from "module_16758" /* 16758 */;
import _mod16760 from "module_16760" /* 16760 */;
import _mod16761 from "module_16761" /* 16761 */;


export default _mod16750 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16760("Symbol");
  let tmpResultResult = _mod16758(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod16761(tmp3.prototype, Object(arg0));
    const tmpResult = _mod16761;
  }
  return tmpResultResult;
});