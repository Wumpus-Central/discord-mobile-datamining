// === Module 16504: ? ===

// Module 16504
import _mod16496 from "module_16496" /* 16496 */;


export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16496(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};