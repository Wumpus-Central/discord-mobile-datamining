// === Module 16615: ? ===

// Module 16615
import _mod16606 from "module_16606" /* 16606 */;
import _mod16614 from "module_16614" /* 16614 */;
import _mod16616 from "module_16616" /* 16616 */;
import _mod16617 from "module_16617" /* 16617 */;


export default _mod16606 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16616("Symbol");
  let tmpResultResult = _mod16614(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod16617(tmp3.prototype, Object(arg0));
    const tmpResult = _mod16617;
  }
  return tmpResultResult;
});