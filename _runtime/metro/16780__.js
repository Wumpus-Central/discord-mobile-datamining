// _runtime/metro/16780__.js
import _mod16727 from "16727__.js";
import _mod16761 from "16761__.js";
import _mod16778 from "16778__.js";

export default _mod16727
  ? (arg0, arg1, arg2) => _mod16778.f(arg0, arg1, _mod16761(1, arg2))
  : (arg0, arg1, arg2) => {
      arg0[arg1] = arg2;
      return arg0;
    };
