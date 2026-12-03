// === Module 15969: ? ===

// Module 15969
import _mod15960 from "module_15960" /* 15960 */;
import _mod15968 from "module_15968" /* 15968 */;
import _mod15970 from "module_15970" /* 15970 */;
import _mod15971 from "module_15971" /* 15971 */;


export default _mod15960 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod15970("Symbol");
  let tmpResultResult = _mod15968(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod15971(tmp3.prototype, Object(arg0));
    const tmpResult = _mod15971;
  }
  return tmpResultResult;
});