// === Module 15931: ? ===

// Module 15931
import _mod15923 from "module_15923" /* 15923 */;


export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod15923(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};