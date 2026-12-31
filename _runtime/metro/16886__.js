// _runtime/metro/16886__.js
import _mod16867 from "16867__.js";
import _mod16871 from "16871__.js";
import _mod16887 from "16887__.js";

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16871(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16867.String(SymbolResult);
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
        tmp2Result = _mod16887;
      }
      if (tmp2Result) {
        tmp2Result = _mod16887 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;
