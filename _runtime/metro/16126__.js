// === Module 16126: ? ===

// Module 16126
import _mod16118 from "module_16118" /* 16118 */;


export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16118(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};