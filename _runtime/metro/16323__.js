// _runtime/metro/16323__.js
import _mod16317 from "16317__.js";
import _mod16318 from "16318__.js";
import _mod16319 from "16319__.js";
import _mod16320 from "16320__.js";
import _mod16321 from "16321__.js";
import _mod16322 from "16322__.js";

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
      let tmp13 = _mod16319;
      let tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "=":
      tmp13 = _mod16319;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "==":
      tmp13 = _mod16319;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "!=":
      return _mod16320(version, version2, arg3);
    case ">":
      return _mod16317(version, version2, arg3);
    case ">=":
      return _mod16321(version, version2, arg3);
    case "<":
      return _mod16318(version, version2, arg3);
    case "<=":
      return _mod16322(version, version2, arg3);
    default:
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
  }
};
