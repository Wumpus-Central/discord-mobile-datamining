// _runtime/metro/16839__.js
import _mod16786 from "16786__.js";
import _mod16820 from "16820__.js";
import _mod16837 from "16837__.js";

export default _mod16786
  ? (arg0, arg1, arg2) => _mod16837.f(arg0, arg1, _mod16820(1, arg2))
  : (arg0, arg1, arg2) => {
      arg0[arg1] = arg2;
      return arg0;
    };
