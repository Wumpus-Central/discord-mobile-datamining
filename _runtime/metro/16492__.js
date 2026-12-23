// === Module 16492: ? ===

// Module 16492
import _mod16484 from "module_16484" /* 16484 */;


export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16484(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};