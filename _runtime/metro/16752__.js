// _runtime/metro/16752__.js
import _mod16718 from "16718__.js";
import _mod16739 from "16739__.js";
import f2 from "../16753_f.js";
import _mod16763 from "16763__.js";
import _mod16764 from "16764__.js";

let closure_2 = _mod16718([].concat);

export default _mod16739("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16763(arg0));
    const f = _mod16764.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
