// === Module 16648: ? ===

// Module 16648
import _mod16640 from "module_16640" /* 16640 */;


export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16640(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};