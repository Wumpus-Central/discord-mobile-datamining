// === Module 15732: ? ===

// Module 15732
import _mod15715 from "module_15715" /* 15715 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15715(arg0, arg2);
  const tmp = new _mod15715(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};