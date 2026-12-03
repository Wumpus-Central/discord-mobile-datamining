// === Module 15677: ? ===

// Module 15677
import _mod15660 from "module_15660" /* 15660 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15660(arg0, arg2);
  const tmp = new _mod15660(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};