// === Module 16142: ? ===

// Module 16142
import _mod16134 from "module_16134" /* 16134 */;


export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16134(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};