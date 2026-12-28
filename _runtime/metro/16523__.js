// === Module 16523: ? ===

// Module 16523
import _mod16506 from "module_16506" /* 16506 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16506(arg0, arg2);
  const tmp = new _mod16506(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};