// _runtime/metro/16764__.js
import _mod16730 from "16730__.js";
import _mod16751 from "16751__.js";
import f2 from "../16765_f.js";
import _mod16775 from "16775__.js";
import _mod16776 from "16776__.js";

let closure_2 = _mod16730([].concat);

export default _mod16751("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16775(arg0));
    const f = _mod16776.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
