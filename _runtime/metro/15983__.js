// _runtime/metro/15983__.js
import _mod15949 from "15949__.js";
import _mod15970 from "15970__.js";
import f2 from "../15984_f.js";
import _mod15994 from "15994__.js";
import _mod15995 from "15995__.js";

let closure_2 = _mod15949([].concat);

export default _mod15970("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod15994(arg0));
    const f = _mod15995.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
