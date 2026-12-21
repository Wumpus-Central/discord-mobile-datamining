// _runtime/metro/16607__.js
import _mod16588 from "16588__.js";
import _mod16592 from "16592__.js";
import _mod16608 from "16608__.js";

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16592(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16588.String(SymbolResult);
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
        tmp2Result = _mod16608;
      }
      if (tmp2Result) {
        tmp2Result = _mod16608 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;
