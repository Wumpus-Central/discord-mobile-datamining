// _runtime/metro/16908__.js
import _mod16874 from "16874__.js";
import _mod16895 from "16895__.js";
import f2 from "../16909_f.js";
import _mod16919 from "16919__.js";
import _mod16920 from "16920__.js";

let closure_2 = _mod16874([].concat);

export default _mod16895("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16919(arg0));
    const f = _mod16920.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
