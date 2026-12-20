// === Module 16374: ? ===

// Module 16374
import _mod16357 from "module_16357" /* 16357 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16357(arg0, arg2);
  const tmp = new _mod16357(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};