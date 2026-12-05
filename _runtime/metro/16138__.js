// _runtime/metro/16138__.js
import _mod16085 from "16085__.js";
import _mod16119 from "16119__.js";
import _mod16136 from "16136__.js";

export default _mod16085
  ? (arg0, arg1, arg2) => _mod16136.f(arg0, arg1, _mod16119(1, arg2))
  : (arg0, arg1, arg2) => {
      arg0[arg1] = arg2;
      return arg0;
    };
