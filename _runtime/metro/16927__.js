// _runtime/metro/16927__.js
import _mod16893 from "16893__.js";
import _mod16914 from "16914__.js";
import f2 from "../16928_f.js";
import _mod16938 from "16938__.js";
import _mod16939 from "16939__.js";

let closure_2 = _mod16893([].concat);

export default _mod16914("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16938(arg0));
    const f = _mod16939.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
