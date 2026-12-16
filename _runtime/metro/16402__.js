// _runtime/metro/16402__.js
import _mod16368 from "16368__.js";
import _mod16389 from "16389__.js";
import f2 from "../16403_f.js";
import _mod16413 from "16413__.js";
import _mod16414 from "16414__.js";

let closure_2 = _mod16368([].concat);

export default _mod16389("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16413(arg0));
    const f = _mod16414.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
