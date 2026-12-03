// _runtime/metro/15686__.js
import _mod15680 from "15680__.js";
import _mod15681 from "15681__.js";
import _mod15682 from "15682__.js";
import _mod15683 from "15683__.js";
import _mod15684 from "15684__.js";
import _mod15685 from "15685__.js";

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
      let tmp13 = _mod15682;
      let tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "=":
      tmp13 = _mod15682;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "==":
      tmp13 = _mod15682;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "!=":
      return _mod15683(version, version2, arg3);
    case ">":
      return _mod15680(version, version2, arg3);
    case ">=":
      return _mod15684(version, version2, arg3);
    case "<":
      return _mod15681(version, version2, arg3);
    case "<=":
      return _mod15685(version, version2, arg3);
    default:
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
  }
};
