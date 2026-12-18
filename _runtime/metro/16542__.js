// _runtime/metro/16542__.js
import _mod16523 from "16523__.js";
import _mod16527 from "16527__.js";
import _mod16543 from "16543__.js";

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16527(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16523.String(SymbolResult);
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
        tmp2Result = _mod16543;
      }
      if (tmp2Result) {
        tmp2Result = _mod16543 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;
