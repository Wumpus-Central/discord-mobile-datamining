// === Module 16658: ? ===

// Module 16658
import _mod16641 from "module_16641" /* 16641 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16641(arg0, arg2);
  const tmp = new _mod16641(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};