// _runtime/metro/16802__.js
import _mod16783 from "16783__.js";
import _mod16787 from "16787__.js";
import _mod16803 from "16803__.js";

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16787(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16783.String(SymbolResult);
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
        tmp2Result = _mod16803;
      }
      if (tmp2Result) {
        tmp2Result = _mod16803 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;
