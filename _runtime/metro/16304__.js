// === Module 16304: ? ===

// Module 16304
import _mod16296 from "module_16296" /* 16296 */;


export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16296(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};