// === Module 16672: ? ===

// Module 16672
import _mod16655 from "module_16655" /* 16655 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16655(arg0, arg2);
  const tmp = new _mod16655(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};