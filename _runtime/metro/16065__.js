// === Module 16065: ? ===

// Module 16065
import _mod16059 from "module_16059" /* 16059 */;
import _mod16060 from "module_16060" /* 16060 */;
import _mod16061 from "module_16061" /* 16061 */;
import _mod16062 from "module_16062" /* 16062 */;
import _mod16063 from "module_16063" /* 16063 */;
import _mod16064 from "module_16064" /* 16064 */;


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
      let tmp13 = _mod16061;
      let tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "=":
      tmp13 = _mod16061;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "==":
      tmp13 = _mod16061;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "!=":
      return _mod16062(version, version2, arg3);
    case ">":
      return _mod16059(version, version2, arg3);
    case ">=":
      return _mod16063(version, version2, arg3);
    case "<":
      return _mod16060(version, version2, arg3);
    case "<=":
      return _mod16064(version, version2, arg3);
    default:
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
  }
};