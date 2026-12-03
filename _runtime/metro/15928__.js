// _runtime/metro/15928__.js
import _mod15894 from "15894__.js";
import _mod15915 from "15915__.js";
import f2 from "../15929_f.js";
import _mod15939 from "15939__.js";
import _mod15940 from "15940__.js";

let closure_2 = _mod15894([].concat);

export default _mod15915("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod15939(arg0));
    const f = _mod15940.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
