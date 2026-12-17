// === Module 16191: ? ===

// Module 16191
import _mod16174 from "module_16174" /* 16174 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16174(arg0, arg2);
  const tmp = new _mod16174(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};