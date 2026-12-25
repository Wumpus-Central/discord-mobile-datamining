// === Module 16505: ? ===

// Module 16505
import _mod16497 from "module_16497" /* 16497 */;


export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16497(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};