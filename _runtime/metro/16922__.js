// _runtime/metro/16922__.js
import _mod16888 from "16888__.js";
import _mod16909 from "16909__.js";
import f2 from "../16923_f.js";
import _mod16933 from "16933__.js";
import _mod16934 from "16934__.js";

let closure_2 = _mod16888([].concat);

export default _mod16909("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16933(arg0));
    const f = _mod16934.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
