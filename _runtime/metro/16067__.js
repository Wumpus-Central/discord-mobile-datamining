// _runtime/metro/16067__.js
import _mod16014 from "16014__.js";
import _mod16048 from "16048__.js";
import _mod16065 from "16065__.js";

export default _mod16014
  ? (arg0, arg1, arg2) => _mod16065.f(arg0, arg1, _mod16048(1, arg2))
  : (arg0, arg1, arg2) => {
      arg0[arg1] = arg2;
      return arg0;
    };
