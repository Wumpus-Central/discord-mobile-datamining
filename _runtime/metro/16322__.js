// _runtime/metro/16322__.js
import _mod16269 from "16269__.js";
import _mod16303 from "16303__.js";
import _mod16320 from "16320__.js";

export default _mod16269
  ? (arg0, arg1, arg2) => _mod16320.f(arg0, arg1, _mod16303(1, arg2))
  : (arg0, arg1, arg2) => {
      arg0[arg1] = arg2;
      return arg0;
    };
