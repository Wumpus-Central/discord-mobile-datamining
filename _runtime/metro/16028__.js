// === Module 16028: ? ===

// Module 16028
import _mod16011 from "module_16011" /* 16011 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16011(arg0, arg2);
  const tmp = new _mod16011(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};