// === Module 16200: ? ===

// Module 16200
import _mod16194 from "module_16194" /* 16194 */;
import _mod16195 from "module_16195" /* 16195 */;
import _mod16196 from "module_16196" /* 16196 */;
import _mod16197 from "module_16197" /* 16197 */;
import _mod16198 from "module_16198" /* 16198 */;
import _mod16199 from "module_16199" /* 16199 */;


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
      let tmp13 = _mod16196;
      let tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "=":
      tmp13 = _mod16196;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "==":
      tmp13 = _mod16196;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "!=":
      return _mod16197(version, version2, arg3);
    case ">":
      return _mod16194(version, version2, arg3);
    case ">=":
      return _mod16198(version, version2, arg3);
    case "<":
      return _mod16195(version, version2, arg3);
    case "<=":
      return _mod16199(version, version2, arg3);
    default:
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
  }
};