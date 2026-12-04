// === Module 15800: ? ===

// Module 15800
import _mod15783 from "module_15783" /* 15783 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15783(arg0, arg2);
  const tmp = new _mod15783(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};