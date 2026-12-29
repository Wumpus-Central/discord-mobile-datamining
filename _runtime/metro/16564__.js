// === Module 16564: ? ===

// Module 16564
import _mod16556 from "module_16556" /* 16556 */;


export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16556(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};