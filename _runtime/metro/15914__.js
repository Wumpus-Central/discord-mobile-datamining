// === Module 15914: ? ===

// Module 15914
import _mod15905 from "module_15905" /* 15905 */;
import _mod15913 from "module_15913" /* 15913 */;
import _mod15915 from "module_15915" /* 15915 */;
import _mod15916 from "module_15916" /* 15916 */;


export default _mod15905 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod15915("Symbol");
  let tmpResultResult = _mod15913(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod15916(tmp3.prototype, Object(arg0));
    const tmpResult = _mod15916;
  }
  return tmpResultResult;
});