// _runtime/metro/16923__.js
import _mod16870 from "16870__.js";
import _mod16904 from "16904__.js";
import _mod16921 from "16921__.js";

export default _mod16870
  ? (arg0, arg1, arg2) => _mod16921.f(arg0, arg1, _mod16904(1, arg2))
  : (arg0, arg1, arg2) => {
      arg0[arg1] = arg2;
      return arg0;
    };
