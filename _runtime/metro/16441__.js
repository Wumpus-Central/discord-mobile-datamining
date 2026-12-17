// _runtime/metro/16441__.js
import _mod16407 from "16407__.js";
import _mod16428 from "16428__.js";
import f2 from "../16442_f.js";
import _mod16452 from "16452__.js";
import _mod16453 from "16453__.js";

let closure_2 = _mod16407([].concat);

export default _mod16428("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16452(arg0));
    const f = _mod16453.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
