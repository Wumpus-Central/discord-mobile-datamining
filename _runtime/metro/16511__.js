// === Module 16511: ? ===

// Module 16511
import _mod16505 from "module_16505" /* 16505 */;
import _mod16506 from "module_16506" /* 16506 */;
import _mod16507 from "module_16507" /* 16507 */;
import _mod16508 from "module_16508" /* 16508 */;
import _mod16509 from "module_16509" /* 16509 */;
import _mod16510 from "module_16510" /* 16510 */;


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
      let tmp13 = _mod16507;
      let tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "=":
      tmp13 = _mod16507;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "==":
      tmp13 = _mod16507;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "!=":
      return _mod16508(version, version2, arg3);
    case ">":
      return _mod16505(version, version2, arg3);
    case ">=":
      return _mod16509(version, version2, arg3);
    case "<":
      return _mod16506(version, version2, arg3);
    case "<=":
      return _mod16510(version, version2, arg3);
    default:
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
  }
};