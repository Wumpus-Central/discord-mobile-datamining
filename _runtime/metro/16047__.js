// === Module 16047: ? ===

// Module 16047
import _mod16039 from "module_16039" /* 16039 */;


export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16039(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};