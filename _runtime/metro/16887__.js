// _runtime/metro/16887__.js
import _mod16853 from "16853__.js";
import _mod16874 from "16874__.js";
import f2 from "../16888_f.js";
import _mod16898 from "16898__.js";
import _mod16899 from "16899__.js";

let closure_2 = _mod16853([].concat);

export default _mod16874("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16898(arg0));
    const f = _mod16899.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
