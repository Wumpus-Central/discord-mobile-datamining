// _runtime/metro/16037__.js
import _mod16031 from "16031__.js";
import _mod16032 from "16032__.js";
import _mod16033 from "16033__.js";
import _mod16034 from "16034__.js";
import _mod16035 from "16035__.js";
import _mod16036 from "16036__.js";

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
      let tmp13 = _mod16033;
      let tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "=":
      tmp13 = _mod16033;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "==":
      tmp13 = _mod16033;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "!=":
      return _mod16034(version, version2, arg3);
    case ">":
      return _mod16031(version, version2, arg3);
    case ">=":
      return _mod16035(version, version2, arg3);
    case "<":
      return _mod16032(version, version2, arg3);
    case "<=":
      return _mod16036(version, version2, arg3);
    default:
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
  }
};
