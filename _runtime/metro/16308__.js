// _runtime/metro/16308__.js
import _mod16274 from "16274__.js";
import _mod16295 from "16295__.js";
import f2 from "../16309_f.js";
import _mod16319 from "16319__.js";
import _mod16320 from "16320__.js";

let closure_2 = _mod16274([].concat);

export default _mod16295("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16319(arg0));
    const f = _mod16320.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
