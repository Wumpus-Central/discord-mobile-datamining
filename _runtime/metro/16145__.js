// === Module 16145: ? ===

// Module 16145
import _mod16139 from "module_16139" /* 16139 */;
import _mod16140 from "module_16140" /* 16140 */;
import _mod16141 from "module_16141" /* 16141 */;
import _mod16142 from "module_16142" /* 16142 */;
import _mod16143 from "module_16143" /* 16143 */;
import _mod16144 from "module_16144" /* 16144 */;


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
      let tmp13 = _mod16141;
      let tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "=":
      tmp13 = _mod16141;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "==":
      tmp13 = _mod16141;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "!=":
      return _mod16142(version, version2, arg3);
    case ">":
      return _mod16139(version, version2, arg3);
    case ">=":
      return _mod16143(version, version2, arg3);
    case "<":
      return _mod16140(version, version2, arg3);
    case "<=":
      return _mod16144(version, version2, arg3);
    default:
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
  }
};