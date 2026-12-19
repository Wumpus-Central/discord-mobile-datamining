// _runtime/metro/16621__.js
import _mod16587 from "16587__.js";
import _mod16608 from "16608__.js";
import f2 from "../16622_f.js";
import _mod16632 from "16632__.js";
import _mod16633 from "16633__.js";

let closure_2 = _mod16587([].concat);

export default _mod16608("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16632(arg0));
    const f = _mod16633.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
