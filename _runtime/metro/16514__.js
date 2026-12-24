// === Module 16514: ? ===

// Module 16514
import _mod16497 from "module_16497" /* 16497 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16497(arg0, arg2);
  const tmp = new _mod16497(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};