// _runtime/metro/16380__.js
import _mod16374 from "16374__.js";
import _mod16375 from "16375__.js";
import _mod16376 from "16376__.js";
import _mod16377 from "16377__.js";
import _mod16378 from "16378__.js";
import _mod16379 from "16379__.js";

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
      let tmp13 = _mod16376;
      let tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "=":
      tmp13 = _mod16376;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "==":
      tmp13 = _mod16376;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    case "!=":
      return _mod16377(version, version2, arg3);
    case ">":
      return _mod16374(version, version2, arg3);
    case ">=":
      return _mod16378(version, version2, arg3);
    case "<":
      return _mod16375(version, version2, arg3);
    case "<=":
      return _mod16379(version, version2, arg3);
    default:
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
  }
};
