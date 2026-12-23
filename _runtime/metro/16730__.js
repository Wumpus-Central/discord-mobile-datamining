// _runtime/metro/16730__.js
import _mod16711 from "16711__.js";
import _mod16715 from "16715__.js";
import _mod16731 from "16731__.js";

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16715(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16711.String(SymbolResult);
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
        tmp2Result = _mod16731;
      }
      if (tmp2Result) {
        tmp2Result = _mod16731 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;
