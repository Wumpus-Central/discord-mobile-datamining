// === Module 15950: ? ===

// Module 15950
import _mod15944 from "module_15944" /* 15944 */;
import _mod15945 from "module_15945" /* 15945 */;
import _mod15946 from "module_15946" /* 15946 */;
import _mod15947 from "module_15947" /* 15947 */;
import _mod15948 from "module_15948" /* 15948 */;
import _mod15949 from "module_15949" /* 15949 */;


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
      let tmp13 = _mod15946;
      let tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "=":
      tmp13 = _mod15946;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "==":
      tmp13 = _mod15946;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "!=":
      return _mod15947(version, version2, arg3);
    case ">":
      return _mod15944(version, version2, arg3);
    case ">=":
      return _mod15948(version, version2, arg3);
    case "<":
      return _mod15945(version, version2, arg3);
    case "<=":
      return _mod15949(version, version2, arg3);
    default:
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
  }
};