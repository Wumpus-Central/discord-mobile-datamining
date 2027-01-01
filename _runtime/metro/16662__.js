// === Module 16662: ? ===

// Module 16662
import _mod16654 from "module_16654" /* 16654 */;


export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16654(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};