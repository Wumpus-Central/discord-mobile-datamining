// _runtime/metro/16417__.js
import _mod16364 from "16364__.js";
import _mod16398 from "16398__.js";
import _mod16415 from "16415__.js";

export default _mod16364
  ? (arg0, arg1, arg2) => _mod16415.f(arg0, arg1, _mod16398(1, arg2))
  : (arg0, arg1, arg2) => {
      arg0[arg1] = arg2;
      return arg0;
    };
