// _runtime/metro/15977__.js
import _mod15971 from "15971__.js";
import _mod15972 from "15972__.js";
import _mod15973 from "15973__.js";
import _mod15974 from "15974__.js";
import _mod15975 from "15975__.js";
import _mod15976 from "15976__.js";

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
      let tmp13 = _mod15973;
      let tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "=":
      tmp13 = _mod15973;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "==":
      tmp13 = _mod15973;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "!=":
      return _mod15974(version, version2, arg3);
    case ">":
      return _mod15971(version, version2, arg3);
    case ">=":
      return _mod15975(version, version2, arg3);
    case "<":
      return _mod15972(version, version2, arg3);
    case "<=":
      return _mod15976(version, version2, arg3);
    default:
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
  }
};
