// _runtime/metro/16051__.js
import _mod16017 from "16017__.js";
import _mod16038 from "16038__.js";
import f2 from "../16052_f.js";
import _mod16062 from "16062__.js";
import _mod16063 from "16063__.js";

let closure_2 = _mod16017([].concat);

export default _mod16038("Reflect", "ownKeys") ||
  function ownKeys(arg0) {
    const fResult = f2.f(_mod16062(arg0));
    const f = _mod16063.f;
    let tmp2 = fResult;
    if (f) {
      tmp2 = closure_2(fResult, f(arg0));
    }
    return tmp2;
  };
