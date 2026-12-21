// _runtime/metro/16644__.js
import _mod16591 from "16591__.js";
import _mod16625 from "16625__.js";
import _mod16642 from "16642__.js";

export default _mod16591
  ? (arg0, arg1, arg2) => _mod16642.f(arg0, arg1, _mod16625(1, arg2))
  : (arg0, arg1, arg2) => {
      arg0[arg1] = arg2;
      return arg0;
    };
