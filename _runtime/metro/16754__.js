// _runtime/metro/16754__.js
import _mod16720 from "16720__.js";
import _mod16741 from "16741__.js";
import f2 from "../16755_f.js";
import _mod16765 from "16765__.js";
import _mod16766 from "16766__.js";

let closure_2 = _mod16720([].concat);

export default _mod16741("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16765(arg0));
    const f = _mod16766.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
