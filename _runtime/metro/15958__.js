// === Module 15958: ? ===

// Module 15958
import _mod15950 from "module_15950" /* 15950 */;


export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod15950(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};