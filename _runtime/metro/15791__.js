// === Module 15791: ? ===

// Module 15791
import _mod15783 from "module_15783" /* 15783 */;


export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod15783(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};