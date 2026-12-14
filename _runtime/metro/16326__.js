// _runtime/metro/16326__.js
import _mod16273 from "16273__.js";
import _mod16307 from "16307__.js";
import _mod16324 from "16324__.js";

export default _mod16273
  ? (arg0, arg1, arg2) => _mod16324.f(arg0, arg1, _mod16307(1, arg2))
  : (arg0, arg1, arg2) => {
      arg0[arg1] = arg2;
      return arg0;
    };
