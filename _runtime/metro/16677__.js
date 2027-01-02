// === Module 16677: ? ===

// Module 16677
import _mod16660 from "module_16660" /* 16660 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16660(arg0, arg2);
  const tmp = new _mod16660(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};