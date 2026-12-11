// === Module 16010: ? ===

// Module 16010
import _mod15993 from "module_15993" /* 15993 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15993(arg0, arg2);
  const tmp = new _mod15993(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};