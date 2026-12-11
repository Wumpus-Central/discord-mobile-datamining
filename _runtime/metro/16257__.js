// _runtime/metro/16257__.js
import _mod16238 from "16238__.js";
import _mod16242 from "16242__.js";
import _mod16258 from "16258__.js";

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16242(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16238.String(SymbolResult);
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
        tmp2Result = _mod16258;
      }
      if (tmp2Result) {
        tmp2Result = _mod16258 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;
