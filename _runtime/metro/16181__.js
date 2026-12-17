// === Module 16181: ? ===

// Module 16181
import _mod16173 from "module_16173" /* 16173 */;


export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16173(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};