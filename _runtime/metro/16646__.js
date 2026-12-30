// _runtime/metro/16646__.js
import _mod16640 from "16640__.js";
import _mod16641 from "16641__.js";
import _mod16642 from "16642__.js";
import _mod16643 from "16643__.js";
import _mod16644 from "16644__.js";
import _mod16645 from "16645__.js";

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
      let tmp13 = _mod16642;
      let tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "=":
      tmp13 = _mod16642;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "==":
      tmp13 = _mod16642;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "!=":
      return _mod16643(version, version2, arg3);
    case ">":
      return _mod16640(version, version2, arg3);
    case ">=":
      return _mod16644(version, version2, arg3);
    case "<":
      return _mod16641(version, version2, arg3);
    case "<=":
      return _mod16645(version, version2, arg3);
    default:
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
  }
};
