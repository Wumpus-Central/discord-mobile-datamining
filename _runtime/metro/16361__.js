// === Module 16361: ? ===

// Module 16361
import _mod16353 from "module_16353" /* 16353 */;


export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16353(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};