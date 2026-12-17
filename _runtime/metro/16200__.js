// _runtime/metro/16200__.js
import _mod16194 from "16194__.js";
import _mod16195 from "16195__.js";
import _mod16196 from "16196__.js";
import _mod16197 from "16197__.js";
import _mod16198 from "16198__.js";
import _mod16199 from "16199__.js";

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
      let tmp13 = _mod16196;
      let tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "=":
      tmp13 = _mod16196;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "==":
      tmp13 = _mod16196;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "!=":
      return _mod16197(version, version2, arg3);
    case ">":
      return _mod16194(version, version2, arg3);
    case ">=":
      return _mod16198(version, version2, arg3);
    case "<":
      return _mod16195(version, version2, arg3);
    case "<=":
      return _mod16199(version, version2, arg3);
    default:
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
  }
};
