// _runtime/metro/16824__.js
import _mod16790 from "16790__.js";
import _mod16811 from "16811__.js";
import f2 from "../16825_f.js";
import _mod16835 from "16835__.js";
import _mod16836 from "16836__.js";

let closure_2 = _mod16790([].concat);

export default _mod16811("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16835(arg0));
    const f = _mod16836.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
