// _runtime/metro/15781__.js
import _mod15747 from "15747__.js";
import _mod15768 from "15768__.js";
import f2 from "../15782_f.js";
import _mod15792 from "15792__.js";
import _mod15793 from "15793__.js";

let closure_2 = _mod15747([].concat);

export default _mod15768("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod15792(arg0));
    const f = _mod15793.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
