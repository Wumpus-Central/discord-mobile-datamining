// _runtime/metro/16194__.js
import _mod16141 from "16141__.js";
import _mod16175 from "16175__.js";
import _mod16192 from "16192__.js";

export default _mod16141
  ? (arg0, arg1, arg2) => _mod16192.f(arg0, arg1, _mod16175(1, arg2))
  : (arg0, arg1, arg2) => {
      arg0[arg1] = arg2;
      return arg0;
    };
