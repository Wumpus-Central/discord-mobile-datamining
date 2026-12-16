// === Module 16140: ? ===

// Module 16140
import _mod16132 from "module_16132" /* 16132 */;


export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16132(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};