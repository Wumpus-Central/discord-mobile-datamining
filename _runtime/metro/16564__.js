// _runtime/metro/16564__.js
import _mod16530 from "16530__.js";
import _mod16551 from "16551__.js";
import f2 from "../16565_f.js";
import _mod16575 from "16575__.js";
import _mod16576 from "16576__.js";

let closure_2 = _mod16530([].concat);

export default _mod16551("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16575(arg0));
    const f = _mod16576.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
