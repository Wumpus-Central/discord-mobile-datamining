// _runtime/metro/16636__.js
import _mod16583 from "16583__.js";
import _mod16617 from "16617__.js";
import _mod16634 from "16634__.js";

export default _mod16583
  ? (arg0, arg1, arg2) => _mod16634.f(arg0, arg1, _mod16617(1, arg2))
  : (arg0, arg1, arg2) => {
      arg0[arg1] = arg2;
      return arg0;
    };
