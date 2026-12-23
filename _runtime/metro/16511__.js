// _runtime/metro/16511__.js
import _mod16505 from "16505__.js";
import _mod16506 from "16506__.js";
import _mod16507 from "16507__.js";
import _mod16508 from "16508__.js";
import _mod16509 from "16509__.js";
import _mod16510 from "16510__.js";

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
      let tmp13 = _mod16507;
      let tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "=":
      tmp13 = _mod16507;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "==":
      tmp13 = _mod16507;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "!=":
      return _mod16508(version, version2, arg3);
    case ">":
      return _mod16505(version, version2, arg3);
    case ">=":
      return _mod16509(version, version2, arg3);
    case "<":
      return _mod16506(version, version2, arg3);
    case "<=":
      return _mod16510(version, version2, arg3);
    default:
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
  }
};
