// _runtime/metro/16234__.js
import _mod16181 from "16181__.js";
import _mod16215 from "16215__.js";
import _mod16232 from "16232__.js";

export default _mod16181
  ? (arg0, arg1, arg2) => _mod16232.f(arg0, arg1, _mod16215(1, arg2))
  : (arg0, arg1, arg2) => {
      arg0[arg1] = arg2;
      return arg0;
    };
