// _runtime/metro/16261__.js
import _mod16227 from "16227__.js";
import _mod16248 from "16248__.js";
import f2 from "../16262_f.js";
import _mod16272 from "16272__.js";
import _mod16273 from "16273__.js";

let closure_2 = _mod16227([].concat);

export default _mod16248("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16272(arg0));
    const f = _mod16273.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
