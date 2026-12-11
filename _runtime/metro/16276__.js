// _runtime/metro/16276__.js
import _mod16223 from "16223__.js";
import _mod16257 from "16257__.js";
import _mod16274 from "16274__.js";

export default _mod16223
  ? (arg0, arg1, arg2) => _mod16274.f(arg0, arg1, _mod16257(1, arg2))
  : (arg0, arg1, arg2) => {
      arg0[arg1] = arg2;
      return arg0;
    };
