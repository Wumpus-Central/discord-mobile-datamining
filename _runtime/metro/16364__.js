// === Module 16364: ? ===

// Module 16364
import _mod16356 from "module_16356" /* 16356 */;


export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16356(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};