// _runtime/metro/16902__.js
import _mod16849 from "16849__.js";
import _mod16883 from "16883__.js";
import _mod16900 from "16900__.js";

export default _mod16849
  ? (arg0, arg1, arg2) => _mod16900.f(arg0, arg1, _mod16883(1, arg2))
  : (arg0, arg1, arg2) => {
      arg0[arg1] = arg2;
      return arg0;
    };
