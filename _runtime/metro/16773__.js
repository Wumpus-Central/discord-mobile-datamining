// _runtime/metro/16773__.js
import _mod16739 from "16739__.js";
import _mod16760 from "16760__.js";
import f2 from "../16774_f.js";
import _mod16784 from "16784__.js";
import _mod16785 from "16785__.js";

let closure_2 = _mod16739([].concat);

export default _mod16760("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16784(arg0));
    const f = _mod16785.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
