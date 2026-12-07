// _runtime/metro/16179__.js
import _mod16145 from "16145__.js";
import _mod16166 from "16166__.js";
import f2 from "../16180_f.js";
import _mod16190 from "16190__.js";
import _mod16191 from "16191__.js";

let closure_2 = _mod16145([].concat);

export default _mod16166("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16190(arg0));
    const f = _mod16191.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
