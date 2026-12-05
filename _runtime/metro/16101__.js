// _runtime/metro/16101__.js
import _mod16082 from "16082__.js";
import _mod16086 from "16086__.js";
import _mod16102 from "16102__.js";

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16086(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16082.String(SymbolResult);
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
        tmp2Result = _mod16102;
      }
      if (tmp2Result) {
        tmp2Result = _mod16102 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;
