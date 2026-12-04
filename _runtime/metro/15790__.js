// === Module 15790: ? ===

// Module 15790
import _mod15782 from "module_15782" /* 15782 */;


export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod15782(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};