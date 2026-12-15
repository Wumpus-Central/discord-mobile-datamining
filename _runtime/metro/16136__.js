// === Module 16136: ? ===

// Module 16136
import _mod16119 from "module_16119" /* 16119 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16119(arg0, arg2);
  const tmp = new _mod16119(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};