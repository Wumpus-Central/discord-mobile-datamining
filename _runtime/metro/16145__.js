// _runtime/metro/16145__.js
import _mod16139 from "16139__.js";
import _mod16140 from "16140__.js";
import _mod16141 from "16141__.js";
import _mod16142 from "16142__.js";
import _mod16143 from "16143__.js";
import _mod16144 from "16144__.js";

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
