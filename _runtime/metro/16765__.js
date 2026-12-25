// _runtime/metro/16765__.js
import _mod16731 from "16731__.js";
import _mod16752 from "16752__.js";
import f2 from "../16766_f.js";
import _mod16776 from "16776__.js";
import _mod16777 from "16777__.js";

let closure_2 = _mod16731([].concat);

export default _mod16752("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16776(arg0));
    const f = _mod16777.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
