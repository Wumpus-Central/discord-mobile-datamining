// === Module 16913: ? ===

// Module 16913
import _mod16904 from "module_16904" /* 16904 */;
import _mod16912 from "module_16912" /* 16912 */;
import _mod16914 from "module_16914" /* 16914 */;
import _mod16915 from "module_16915" /* 16915 */;


export default _mod16904 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16914("Symbol");
  let tmpResultResult = _mod16912(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod16915(tmp3.prototype, Object(arg0));
    const tmpResult = _mod16915;
  }
  return tmpResultResult;
});