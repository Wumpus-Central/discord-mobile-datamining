// _runtime/metro/16942__.js
import _mod16889 from "16889__.js";
import _mod16923 from "16923__.js";
import _mod16940 from "16940__.js";

export default _mod16889
  ? (arg0, arg1, arg2) => _mod16940.f(arg0, arg1, _mod16923(1, arg2))
  : (arg0, arg1, arg2) => {
      arg0[arg1] = arg2;
      return arg0;
    };
