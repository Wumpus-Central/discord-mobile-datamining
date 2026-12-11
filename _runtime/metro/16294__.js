// _runtime/metro/16294__.js
import _mod16241 from "16241__.js";
import _mod16275 from "16275__.js";
import _mod16292 from "16292__.js";

export default _mod16241
  ? (arg0, arg1, arg2) => _mod16292.f(arg0, arg1, _mod16275(1, arg2))
  : (arg0, arg1, arg2) => {
      arg0[arg1] = arg2;
      return arg0;
    };
