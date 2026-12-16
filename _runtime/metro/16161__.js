// === Module 16161: ? ===

// Module 16161
import _mod16155 from "module_16155" /* 16155 */;
import _mod16156 from "module_16156" /* 16156 */;
import _mod16157 from "module_16157" /* 16157 */;
import _mod16158 from "module_16158" /* 16158 */;
import _mod16159 from "module_16159" /* 16159 */;
import _mod16160 from "module_16160" /* 16160 */;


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
      let tmp13 = _mod16157;
      let tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "=":
      tmp13 = _mod16157;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "==":
      tmp13 = _mod16157;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "!=":
      return _mod16158(version, version2, arg3);
    case ">":
      return _mod16155(version, version2, arg3);
    case ">=":
      return _mod16159(version, version2, arg3);
    case "<":
      return _mod16156(version, version2, arg3);
    case "<=":
      return _mod16160(version, version2, arg3);
    default:
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
  }
};