// _runtime/metro/16532__.js
import _mod16526 from "16526__.js";
import _mod16527 from "16527__.js";
import _mod16528 from "16528__.js";
import _mod16529 from "16529__.js";
import _mod16530 from "16530__.js";
import _mod16531 from "16531__.js";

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
      let tmp13 = _mod16528;
      let tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "=":
      tmp13 = _mod16528;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "==":
      tmp13 = _mod16528;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "!=":
      return _mod16529(version, version2, arg3);
    case ">":
      return _mod16526(version, version2, arg3);
    case ">=":
      return _mod16530(version, version2, arg3);
    case "<":
      return _mod16527(version, version2, arg3);
    case "<=":
      return _mod16531(version, version2, arg3);
    default:
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
  }
};
