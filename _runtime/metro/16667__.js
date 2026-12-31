// _runtime/metro/16667__.js
import _mod16661 from "16661__.js";
import _mod16662 from "16662__.js";
import _mod16663 from "16663__.js";
import _mod16664 from "16664__.js";
import _mod16665 from "16665__.js";
import _mod16666 from "16666__.js";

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
      let tmp13 = _mod16663;
      let tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "=":
      tmp13 = _mod16663;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "==":
      tmp13 = _mod16663;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "!=":
      return _mod16664(version, version2, arg3);
    case ">":
      return _mod16661(version, version2, arg3);
    case ">=":
      return _mod16665(version, version2, arg3);
    case "<":
      return _mod16662(version, version2, arg3);
    case "<=":
      return _mod16666(version, version2, arg3);
    default:
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
  }
};
