// _runtime/metro/16207__.js
import _mod16154 from "16154__.js";
import _mod16188 from "16188__.js";
import _mod16205 from "16205__.js";

export default _mod16154
  ? (arg0, arg1, arg2) => _mod16205.f(arg0, arg1, _mod16188(1, arg2))
  : (arg0, arg1, arg2) => {
      arg0[arg1] = arg2;
      return arg0;
    };
