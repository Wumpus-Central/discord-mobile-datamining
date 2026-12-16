// _runtime/metro/16400__.js
import _mod16366 from "16366__.js";
import _mod16387 from "16387__.js";
import f2 from "../16401_f.js";
import _mod16411 from "16411__.js";
import _mod16412 from "16412__.js";

let closure_2 = _mod16366([].concat);

export default _mod16387("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16411(arg0));
    const f = _mod16412.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
