// _runtime/metro/16380__.js
import _mod16361 from "16361__.js";
import _mod16365 from "16365__.js";
import _mod16381 from "16381__.js";

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16365(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16361.String(SymbolResult);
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
        tmp2Result = _mod16381;
      }
      if (tmp2Result) {
        tmp2Result = _mod16381 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;
