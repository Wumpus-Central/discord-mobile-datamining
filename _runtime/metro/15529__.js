// === Module 15529: ? ===

// Module 15529
import _mod15512 from "module_15512" /* 15512 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15512(arg0, arg2);
  const tmp = new _mod15512(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};