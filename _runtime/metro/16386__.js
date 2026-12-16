// === Module 16386: ? ===

// Module 16386
import _mod16377 from "module_16377" /* 16377 */;
import _mod16385 from "module_16385" /* 16385 */;
import _mod16387 from "module_16387" /* 16387 */;
import _mod16388 from "module_16388" /* 16388 */;


export default _mod16377 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16387("Symbol");
  let tmpResultResult = _mod16385(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod16388(tmp3.prototype, Object(arg0));
    const tmpResult = _mod16388;
  }
  return tmpResultResult;
});