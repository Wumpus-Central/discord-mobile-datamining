// _runtime/metro/15809__.js
import _mod15803 from "15803__.js";
import _mod15804 from "15804__.js";
import _mod15805 from "15805__.js";
import _mod15806 from "15806__.js";
import _mod15807 from "15807__.js";
import _mod15808 from "15808__.js";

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
      let tmp13 = _mod15805;
      let tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "=":
      tmp13 = _mod15805;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "==":
      tmp13 = _mod15805;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "!=":
      return _mod15806(version, version2, arg3);
    case ">":
      return _mod15803(version, version2, arg3);
    case ">=":
      return _mod15807(version, version2, arg3);
    case "<":
      return _mod15804(version, version2, arg3);
    case "<=":
      return _mod15808(version, version2, arg3);
    default:
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
  }
};
