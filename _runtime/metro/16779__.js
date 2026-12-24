// _runtime/metro/16779__.js
import _mod16726 from "16726__.js";
import _mod16760 from "16760__.js";
import _mod16777 from "16777__.js";

export default _mod16726
  ? (arg0, arg1, arg2) => _mod16777.f(arg0, arg1, _mod16760(1, arg2))
  : (arg0, arg1, arg2) => {
      arg0[arg1] = arg2;
      return arg0;
    };
