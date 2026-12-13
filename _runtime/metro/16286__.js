// _runtime/metro/16286__.js
import _mod16267 from "16267__.js";
import _mod16271 from "16271__.js";
import _mod16287 from "16287__.js";

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16271(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16267.String(SymbolResult);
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
        tmp2Result = _mod16287;
      }
      if (tmp2Result) {
        tmp2Result = _mod16287 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;
