// === Module 16494: ? ===

// Module 16494
import _mod16486 from "module_16486" /* 16486 */;


export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16486(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};