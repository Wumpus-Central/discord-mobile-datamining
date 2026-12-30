// === Module 16627: ? ===

// Module 16627
import _mod16619 from "module_16619" /* 16619 */;


export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16619(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};