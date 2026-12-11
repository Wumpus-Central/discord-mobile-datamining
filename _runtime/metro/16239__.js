// _runtime/metro/16239__.js
import _mod16220 from "16220__.js";
import _mod16224 from "16224__.js";
import _mod16240 from "16240__.js";

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16224(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16220.String(SymbolResult);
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
        tmp2Result = _mod16240;
      }
      if (tmp2Result) {
        tmp2Result = _mod16240 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;
