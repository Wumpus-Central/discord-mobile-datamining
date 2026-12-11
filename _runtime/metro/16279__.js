// _runtime/metro/16279__.js
import _mod16245 from "16245__.js";
import _mod16266 from "16266__.js";
import f2 from "../16280_f.js";
import _mod16290 from "16290__.js";
import _mod16291 from "16291__.js";

let closure_2 = _mod16245([].concat);

export default _mod16266("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16290(arg0));
    const f = _mod16291.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
