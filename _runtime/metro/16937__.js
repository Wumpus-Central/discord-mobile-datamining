// _runtime/metro/16937__.js
import _mod16884 from "16884__.js";
import _mod16918 from "16918__.js";
import _mod16935 from "16935__.js";

export default _mod16884
  ? (arg0, arg1, arg2) => _mod16935.f(arg0, arg1, _mod16918(1, arg2))
  : (arg0, arg1, arg2) => {
      arg0[arg1] = arg2;
      return arg0;
    };
