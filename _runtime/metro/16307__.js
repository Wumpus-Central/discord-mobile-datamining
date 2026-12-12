// _runtime/metro/16307__.js
import _mod16273 from "16273__.js";
import _mod16294 from "16294__.js";
import f2 from "../16308_f.js";
import _mod16318 from "16318__.js";
import _mod16319 from "16319__.js";

let closure_2 = _mod16273([].concat);

export default _mod16294("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16318(arg0));
    const f = _mod16319.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
