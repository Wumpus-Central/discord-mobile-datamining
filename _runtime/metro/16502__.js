// === Module 16502: ? ===

// Module 16502
import _mod16485 from "module_16485" /* 16485 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16485(arg0, arg2);
  const tmp = new _mod16485(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};