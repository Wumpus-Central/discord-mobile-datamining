// _runtime/metro/16456__.js
import _mod16403 from "16403__.js";
import _mod16437 from "16437__.js";
import _mod16454 from "16454__.js";

export default _mod16403
  ? (arg0, arg1, arg2) => _mod16454.f(arg0, arg1, _mod16437(1, arg2))
  : (arg0, arg1, arg2) => {
      arg0[arg1] = arg2;
      return arg0;
    };
