// _runtime/metro/16192__.js
import _mod16158 from "16158__.js";
import _mod16179 from "16179__.js";
import f2 from "../16193_f.js";
import _mod16203 from "16203__.js";
import _mod16204 from "16204__.js";

let closure_2 = _mod16158([].concat);

export default _mod16179("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16203(arg0));
    const f = _mod16204.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
