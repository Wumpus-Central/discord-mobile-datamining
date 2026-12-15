// === Module 16373: ? ===

// Module 16373
import _mod16364 from "module_16364" /* 16364 */;
import _mod16372 from "module_16372" /* 16372 */;
import _mod16374 from "module_16374" /* 16374 */;
import _mod16375 from "module_16375" /* 16375 */;


export default _mod16364 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16374("Symbol");
  let tmpResultResult = _mod16372(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod16375(tmp3.prototype, Object(arg0));
    const tmpResult = _mod16375;
  }
  return tmpResultResult;
});