// === Module 15519: ? ===

// Module 15519
import _mod15511 from "module_15511" /* 15511 */;


export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod15511(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};