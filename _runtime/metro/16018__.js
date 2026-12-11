// === Module 16018: ? ===

// Module 16018
import _mod16010 from "module_16010" /* 16010 */;


export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16010(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};