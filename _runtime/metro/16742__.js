// _runtime/metro/16742__.js
import _mod16723 from "16723__.js";
import _mod16727 from "16727__.js";
import _mod16743 from "16743__.js";

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16727(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16723.String(SymbolResult);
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
        tmp2Result = _mod16743;
      }
      if (tmp2Result) {
        tmp2Result = _mod16743 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;
