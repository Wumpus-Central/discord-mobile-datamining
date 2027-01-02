// === Module 16667: ? ===

// Module 16667
import _mod16659 from "module_16659" /* 16659 */;


export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16659(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};