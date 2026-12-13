// _runtime/metro/16323__.js
import _mod16270 from "16270__.js";
import _mod16304 from "16304__.js";
import _mod16321 from "16321__.js";

export default _mod16270
  ? (arg0, arg1, arg2) => _mod16321.f(arg0, arg1, _mod16304(1, arg2))
  : (arg0, arg1, arg2) => {
      arg0[arg1] = arg2;
      return arg0;
    };
