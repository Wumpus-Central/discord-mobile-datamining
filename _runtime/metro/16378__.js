// _runtime/metro/16378__.js
import _mod16359 from "16359__.js";
import _mod16363 from "16363__.js";
import _mod16379 from "16379__.js";

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16363(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16359.String(SymbolResult);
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
        tmp2Result = _mod16379;
      }
      if (tmp2Result) {
        tmp2Result = _mod16379 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;
