// _runtime/metro/16311__.js
import _mod16277 from "16277__.js";
import _mod16298 from "16298__.js";
import f2 from "../16312_f.js";
import _mod16322 from "16322__.js";
import _mod16323 from "16323__.js";

let closure_2 = _mod16277([].concat);

export default _mod16298("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16322(arg0));
    const f = _mod16323.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
