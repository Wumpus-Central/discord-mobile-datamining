// === Module 16513: ? ===

// Module 16513
import _mod16505 from "module_16505" /* 16505 */;


export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16505(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};