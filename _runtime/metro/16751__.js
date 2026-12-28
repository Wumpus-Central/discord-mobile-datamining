// _runtime/metro/16751__.js
import _mod16732 from "16732__.js";
import _mod16736 from "16736__.js";
import _mod16752 from "16752__.js";

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16736(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16732.String(SymbolResult);
    let tmp5 = !StringResult;
    if (StringResult) {
      const _Object = Object;
      const _Symbol = Symbol;
      tmp5 = !(Object(SymbolResult) instanceof Symbol);
    }
    if (!tmp5) {
      const _Symbol2 = Symbol;
      let tmp2Result = !sham;
      if (!sham) {
        tmp2Result = _mod16752;
      }
      if (tmp2Result) {
        tmp2Result = _mod16752 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;
