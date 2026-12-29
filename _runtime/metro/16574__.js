// === Module 16574: ? ===

// Module 16574
import _mod16557 from "module_16557" /* 16557 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16557(arg0, arg2);
  const tmp = new _mod16557(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};