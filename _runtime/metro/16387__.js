// _runtime/metro/16387__.js
import _mod16353 from "16353__.js";
import _mod16374 from "16374__.js";
import f2 from "../16388_f.js";
import _mod16398 from "16398__.js";
import _mod16399 from "16399__.js";

let closure_2 = _mod16353([].concat);

export default _mod16374("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16398(arg0));
    const f = _mod16399.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
