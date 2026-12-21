// === Module 16388: ? ===

// Module 16388
import _mod16382 from "module_16382" /* 16382 */;
import _mod16383 from "module_16383" /* 16383 */;
import _mod16384 from "module_16384" /* 16384 */;
import _mod16385 from "module_16385" /* 16385 */;
import _mod16386 from "module_16386" /* 16386 */;
import _mod16387 from "module_16387" /* 16387 */;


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
      let tmp13 = _mod16384;
      let tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "=":
      tmp13 = _mod16384;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "==":
      tmp13 = _mod16384;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "!=":
      return _mod16385(version, version2, arg3);
    case ">":
      return _mod16382(version, version2, arg3);
    case ">=":
      return _mod16386(version, version2, arg3);
    case "<":
      return _mod16383(version, version2, arg3);
    case "<=":
      return _mod16387(version, version2, arg3);
    default:
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
  }
};