// === Module 16289: ? ===

// Module 16289
import _mod16270 from "module_16270" /* 16270 */;
import _mod16274 from "module_16274" /* 16274 */;
import _mod16290 from "module_16290" /* 16290 */;

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16274(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16270.String(SymbolResult);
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
        tmp2Result = _mod16290;
      }
      if (tmp2Result) {
        tmp2Result = _mod16290 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;