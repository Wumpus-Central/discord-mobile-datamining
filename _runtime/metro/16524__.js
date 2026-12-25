// _runtime/metro/16524__.js
import _mod16518 from "16518__.js";
import _mod16519 from "16519__.js";
import _mod16520 from "16520__.js";
import _mod16521 from "16521__.js";
import _mod16522 from "16522__.js";
import _mod16523 from "16523__.js";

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
      let tmp13 = _mod16520;
      let tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "=":
      tmp13 = _mod16520;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "==":
      tmp13 = _mod16520;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "!=":
      return _mod16521(version, version2, arg3);
    case ">":
      return _mod16518(version, version2, arg3);
    case ">=":
      return _mod16522(version, version2, arg3);
    case "<":
      return _mod16519(version, version2, arg3);
    case "<=":
      return _mod16523(version, version2, arg3);
    default:
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
  }
};
