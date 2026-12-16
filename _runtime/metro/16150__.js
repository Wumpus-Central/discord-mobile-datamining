// === Module 16150: ? ===

// Module 16150
import _mod16133 from "module_16133" /* 16133 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16133(arg0, arg2);
  const tmp = new _mod16133(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};