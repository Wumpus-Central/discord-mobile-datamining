// === Module 16379: ? ===

// Module 16379
import _mod16362 from "module_16362" /* 16362 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16362(arg0, arg2);
  const tmp = new _mod16362(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};