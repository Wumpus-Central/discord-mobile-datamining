// === Module 15937: ? ===

// Module 15937
import _mod15931 from "module_15931" /* 15931 */;
import _mod15932 from "module_15932" /* 15932 */;
import _mod15933 from "module_15933" /* 15933 */;
import _mod15934 from "module_15934" /* 15934 */;
import _mod15935 from "module_15935" /* 15935 */;
import _mod15936 from "module_15936" /* 15936 */;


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
      let tmp13 = _mod15933;
      let tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "=":
      tmp13 = _mod15933;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "==":
      tmp13 = _mod15933;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "!=":
      return _mod15934(version, version2, arg3);
    case ">":
      return _mod15931(version, version2, arg3);
    case ">=":
      return _mod15935(version, version2, arg3);
    case "<":
      return _mod15932(version, version2, arg3);
    case "<=":
      return _mod15936(version, version2, arg3);
    default:
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
  }
};