// === Module 16037: ? ===

// Module 16037
import _mod16031 from "module_16031" /* 16031 */;
import _mod16032 from "module_16032" /* 16032 */;
import _mod16033 from "module_16033" /* 16033 */;
import _mod16034 from "module_16034" /* 16034 */;
import _mod16035 from "module_16035" /* 16035 */;
import _mod16036 from "module_16036" /* 16036 */;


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
      let tmp13 = _mod16033;
      let tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "=":
      tmp13 = _mod16033;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "==":
      tmp13 = _mod16033;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "!=":
      return _mod16034(version, version2, arg3);
    case ">":
      return _mod16031(version, version2, arg3);
    case ">=":
      return _mod16035(version, version2, arg3);
    case "<":
      return _mod16032(version, version2, arg3);
    case "<=":
      return _mod16036(version, version2, arg3);
    default:
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
  }
};