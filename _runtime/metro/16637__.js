// === Module 16637: ? ===

// Module 16637
import _mod16620 from "module_16620" /* 16620 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16620(arg0, arg2);
  const tmp = new _mod16620(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};