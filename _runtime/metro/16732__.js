// _runtime/metro/16732__.js
import _mod16713 from "16713__.js";
import _mod16717 from "16717__.js";
import _mod16733 from "16733__.js";

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16717(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16713.String(SymbolResult);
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
        tmp2Result = _mod16733;
      }
      if (tmp2Result) {
        tmp2Result = _mod16733 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;
