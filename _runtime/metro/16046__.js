// === Module 16046: ? ===

// Module 16046
import _mod16038 from "module_16038" /* 16038 */;


export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16038(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};