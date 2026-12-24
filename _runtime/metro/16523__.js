// === Module 16523: ? ===

// Module 16523
import _mod16517 from "module_16517" /* 16517 */;
import _mod16518 from "module_16518" /* 16518 */;
import _mod16519 from "module_16519" /* 16519 */;
import _mod16520 from "module_16520" /* 16520 */;
import _mod16521 from "module_16521" /* 16521 */;
import _mod16522 from "module_16522" /* 16522 */;


export default (version, arg1, version2, arg3) => {
  switch (arg1) {
    case "===":
      let version3 = version;
      if (typeof version === "object") {
        version3 = version.version;
      }
      let version4 = version2;
      if (typeof version2 === "object") {
        version4 = version2.version;
      }
      return version3 === version4;
    case "!==":
      if (typeof version === "object") {
        version = version.version;
      }
      if (typeof version2 === "object") {
        version2 = version2.version;
      }
      return version !== version2;
    case "":
      let tmp13 = _mod16519;
      let tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "=":
      tmp13 = _mod16519;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "==":
      tmp13 = _mod16519;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "!=":
      return _mod16520(version, version2, arg3);
    case ">":
      return _mod16517(version, version2, arg3);
    case ">=":
      return _mod16521(version, version2, arg3);
    case "<":
      return _mod16518(version, version2, arg3);
    case "<=":
      return _mod16522(version, version2, arg3);
    default:
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
  }
};