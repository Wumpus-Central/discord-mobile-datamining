// === Module 16751: ? ===

// Module 16751
import _mod16742 from "module_16742" /* 16742 */;
import _mod16750 from "module_16750" /* 16750 */;
import _mod16752 from "module_16752" /* 16752 */;
import _mod16753 from "module_16753" /* 16753 */;


export default _mod16742 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16752("Symbol");
  let tmpResultResult = _mod16750(tmp3);
  if (tmpResultResult) {
    tmpResultResult = _mod16753(tmp3.prototype, Object(arg0));
    const tmpResult = _mod16753;
  }
  return tmpResultResult;
});