// _runtime/metro/16579__.js
import _mod16526 from "16526__.js";
import _mod16560 from "16560__.js";
import _mod16577 from "16577__.js";

export default _mod16526
  ? (arg0, arg1, arg2) => _mod16577.f(arg0, arg1, _mod16560(1, arg2))
  : (arg0, arg1, arg2) => {
      arg0[arg1] = arg2;
      return arg0;
    };
