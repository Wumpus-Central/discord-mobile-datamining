// _runtime/metro/16052__.js
import _mod16018 from "16018__.js";
import _mod16039 from "16039__.js";
import f2 from "../16053_f.js";
import _mod16063 from "16063__.js";
import _mod16064 from "16064__.js";

let closure_2 = _mod16018([].concat);

export default _mod16039("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16063(arg0));
    const f = _mod16064.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
