// === Module 15928: ? ===

// Module 15928
import _mod15911 from "module_15911" /* 15911 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15911(arg0, arg2);
  const tmp = new _mod15911(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};