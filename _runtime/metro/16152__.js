// === Module 16152: ? ===

// Module 16152
import _mod16135 from "module_16135" /* 16135 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16135(arg0, arg2);
  const tmp = new _mod16135(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};