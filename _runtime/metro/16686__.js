// === Module 16686: ? ===

// Module 16686
import _mod16680 from "module_16680" /* 16680 */;
import _mod16681 from "module_16681" /* 16681 */;
import _mod16682 from "module_16682" /* 16682 */;
import _mod16683 from "module_16683" /* 16683 */;
import _mod16684 from "module_16684" /* 16684 */;
import _mod16685 from "module_16685" /* 16685 */;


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
      let tmp13 = _mod16682;
      let tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "=":
      tmp13 = _mod16682;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "==":
      tmp13 = _mod16682;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "!=":
      return _mod16683(version, version2, arg3);
    case ">":
      return _mod16680(version, version2, arg3);
    case ">=":
      return _mod16684(version, version2, arg3);
    case "<":
      return _mod16681(version, version2, arg3);
    case "<=":
      return _mod16685(version, version2, arg3);
    default:
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
  }
};