// === Module 15667: ? ===

// Module 15667
import _mod15659 from "module_15659" /* 15659 */;


export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod15659(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};