// _runtime/metro/16219__.js
import _mod16185 from "16185__.js";
import _mod16206 from "16206__.js";
import f2 from "../16220_f.js";
import _mod16230 from "16230__.js";
import _mod16231 from "16231__.js";

let closure_2 = _mod16185([].concat);

export default _mod16206("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16230(arg0));
    const f = _mod16231.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
