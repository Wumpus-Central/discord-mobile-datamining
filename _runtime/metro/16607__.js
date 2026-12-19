// === Module 16607: ? ===

// Module 16607
import _mod16598 from "module_16598" /* 16598 */;
import _mod16606 from "module_16606" /* 16606 */;
import _mod16608 from "module_16608" /* 16608 */;
import _mod16609 from "module_16609" /* 16609 */;


export default _mod16598 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16608("Symbol");
  let tmpResultResult = _mod16606(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod16609(tmp3.prototype, Object(arg0));
    const tmpResult = _mod16609;
  }
  return tmpResultResult;
});