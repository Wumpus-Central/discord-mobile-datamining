// === Module 16019: ? ===

// Module 16019
import _mod16013 from "module_16013" /* 16013 */;
import _mod16014 from "module_16014" /* 16014 */;
import _mod16015 from "module_16015" /* 16015 */;
import _mod16016 from "module_16016" /* 16016 */;
import _mod16017 from "module_16017" /* 16017 */;
import _mod16018 from "module_16018" /* 16018 */;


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
      let tmp13 = _mod16015;
      let tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "=":
      tmp13 = _mod16015;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "==":
      tmp13 = _mod16015;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "!=":
      return _mod16016(version, version2, arg3);
    case ">":
      return _mod16013(version, version2, arg3);
    case ">=":
      return _mod16017(version, version2, arg3);
    case "<":
      return _mod16014(version, version2, arg3);
    case "<=":
      return _mod16018(version, version2, arg3);
    default:
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
  }
};