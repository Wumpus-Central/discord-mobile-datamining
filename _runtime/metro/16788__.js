// _runtime/metro/16788__.js
import _mod16735 from "16735__.js";
import _mod16769 from "16769__.js";
import _mod16786 from "16786__.js";

export default _mod16735
  ? (arg0, arg1, arg2) => _mod16786.f(arg0, arg1, _mod16769(1, arg2))
  : (arg0, arg1, arg2) => {
      arg0[arg1] = arg2;
      return arg0;
    };
