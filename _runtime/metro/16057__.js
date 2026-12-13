// === Module 16057: ? ===

// Module 16057
import _mod16040 from "module_16040" /* 16040 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16040(arg0, arg2);
  const tmp = new _mod16040(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};