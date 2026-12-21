// _runtime/metro/16629__.js
import _mod16595 from "16595__.js";
import _mod16616 from "16616__.js";
import f2 from "../16630_f.js";
import _mod16640 from "16640__.js";
import _mod16641 from "16641__.js";

let closure_2 = _mod16595([].concat);

export default _mod16616("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16640(arg0));
    const f = _mod16641.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
