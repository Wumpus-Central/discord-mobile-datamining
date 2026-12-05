// _runtime/metro/16123__.js
import _mod16089 from "16089__.js";
import _mod16110 from "16110__.js";
import f2 from "../16124_f.js";
import _mod16134 from "16134__.js";
import _mod16135 from "16135__.js";

let closure_2 = _mod16089([].concat);

export default _mod16110("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16134(arg0));
    const f = _mod16135.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
