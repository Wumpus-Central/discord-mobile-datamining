// === Module 16369: ? ===

// Module 16369
import _mod16361 from "module_16361" /* 16361 */;


export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16361(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};