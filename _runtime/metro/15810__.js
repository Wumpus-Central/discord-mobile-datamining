// === Module 15810: ? ===

// Module 15810
import _mod15804 from "module_15804" /* 15804 */;
import _mod15805 from "module_15805" /* 15805 */;
import _mod15806 from "module_15806" /* 15806 */;
import _mod15807 from "module_15807" /* 15807 */;
import _mod15808 from "module_15808" /* 15808 */;
import _mod15809 from "module_15809" /* 15809 */;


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
      let tmp13 = _mod15806;
      let tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "=":
      tmp13 = _mod15806;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "==":
      tmp13 = _mod15806;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "!=":
      return _mod15807(version, version2, arg3);
    case ">":
      return _mod15804(version, version2, arg3);
    case ">=":
      return _mod15808(version, version2, arg3);
    case "<":
      return _mod15805(version, version2, arg3);
    case "<=":
      return _mod15809(version, version2, arg3);
    default:
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
  }
};