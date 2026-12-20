// _runtime/metro/16624__.js
import _mod16590 from "16590__.js";
import _mod16611 from "16611__.js";
import f2 from "../16625_f.js";
import _mod16635 from "16635__.js";
import _mod16636 from "16636__.js";

let closure_2 = _mod16590([].concat);

export default _mod16611("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16635(arg0));
    const f = _mod16636.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
