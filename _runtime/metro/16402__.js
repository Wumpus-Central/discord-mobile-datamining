// _runtime/metro/16402__.js
import _mod16349 from "16349__.js";
import _mod16383 from "16383__.js";
import _mod16400 from "16400__.js";

export default _mod16349
  ? (arg0, arg1, arg2) => _mod16400.f(arg0, arg1, _mod16383(1, arg2))
  : (arg0, arg1, arg2) => {
      arg0[arg1] = arg2;
      return arg0;
    };
