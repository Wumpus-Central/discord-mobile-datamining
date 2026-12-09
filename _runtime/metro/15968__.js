// === Module 15968: ? ===

// Module 15968
import _mod15951 from "module_15951" /* 15951 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15951(arg0, arg2);
  const tmp = new _mod15951(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};