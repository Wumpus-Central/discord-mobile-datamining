// === Module 16383: ? ===

// Module 16383
import _mod16377 from "module_16377" /* 16377 */;
import _mod16378 from "module_16378" /* 16378 */;
import _mod16379 from "module_16379" /* 16379 */;
import _mod16380 from "module_16380" /* 16380 */;
import _mod16381 from "module_16381" /* 16381 */;
import _mod16382 from "module_16382" /* 16382 */;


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
      let tmp13 = _mod16379;
      let tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "=":
      tmp13 = _mod16379;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "==":
      tmp13 = _mod16379;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "!=":
      return _mod16380(version, version2, arg3);
    case ">":
      return _mod16377(version, version2, arg3);
    case ">=":
      return _mod16381(version, version2, arg3);
    case "<":
      return _mod16378(version, version2, arg3);
    case "<=":
      return _mod16382(version, version2, arg3);
    default:
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
  }
};