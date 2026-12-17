// _runtime/metro/16419__.js
import _mod16400 from "16400__.js";
import _mod16404 from "16404__.js";
import _mod16420 from "16420__.js";

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16404(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16400.String(SymbolResult);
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
        tmp2Result = _mod16420;
      }
      if (tmp2Result) {
        tmp2Result = _mod16420 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;
