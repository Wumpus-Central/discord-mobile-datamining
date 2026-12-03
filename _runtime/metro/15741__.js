// === Module 15741: ? ===

// Module 15741
import _mod15735 from "module_15735" /* 15735 */;
import _mod15736 from "module_15736" /* 15736 */;
import _mod15737 from "module_15737" /* 15737 */;
import _mod15738 from "module_15738" /* 15738 */;
import _mod15739 from "module_15739" /* 15739 */;
import _mod15740 from "module_15740" /* 15740 */;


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
      let tmp13 = _mod15737;
      let tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "=":
      tmp13 = _mod15737;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "==":
      tmp13 = _mod15737;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "!=":
      return _mod15738(version, version2, arg3);
    case ">":
      return _mod15735(version, version2, arg3);
    case ">=":
      return _mod15739(version, version2, arg3);
    case "<":
      return _mod15736(version, version2, arg3);
    case "<=":
      return _mod15740(version, version2, arg3);
    default:
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
  }
};