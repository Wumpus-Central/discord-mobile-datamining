// === Module 16314: ? ===

// Module 16314
import _mod16297 from "module_16297" /* 16297 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16297(arg0, arg2);
  const tmp = new _mod16297(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};