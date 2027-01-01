// _runtime/metro/16681__.js
import _mod16675 from "16675__.js";
import _mod16676 from "16676__.js";
import _mod16677 from "16677__.js";
import _mod16678 from "16678__.js";
import _mod16679 from "16679__.js";
import _mod16680 from "16680__.js";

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
      let tmp13 = _mod16677;
      let tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "=":
      tmp13 = _mod16677;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "==":
      tmp13 = _mod16677;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "!=":
      return _mod16678(version, version2, arg3);
    case ">":
      return _mod16675(version, version2, arg3);
    case ">=":
      return _mod16679(version, version2, arg3);
    case "<":
      return _mod16676(version, version2, arg3);
    case "<=":
      return _mod16680(version, version2, arg3);
    default:
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
  }
};
