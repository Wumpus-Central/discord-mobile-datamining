// === Module 16515: ? ===

// Module 16515
import _mod16498 from "module_16498" /* 16498 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16498(arg0, arg2);
  const tmp = new _mod16498(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};