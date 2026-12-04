// _runtime/metro/16066__.js
import _mod16013 from "16013__.js";
import _mod16047 from "16047__.js";
import _mod16064 from "16064__.js";

export default _mod16013
  ? (arg0, arg1, arg2) => _mod16064.f(arg0, arg1, _mod16047(1, arg2))
  : (arg0, arg1, arg2) => {
      arg0[arg1] = arg2;
      return arg0;
    };
