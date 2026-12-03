// === Module 15722: ? ===

// Module 15722
import _mod15714 from "module_15714" /* 15714 */;


export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod15714(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};