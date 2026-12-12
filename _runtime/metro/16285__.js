// === Module 16285: ? ===

// Module 16285
import _mod16266 from "module_16266" /* 16266 */;
import _mod16270 from "module_16270" /* 16270 */;
import _mod16286 from "module_16286" /* 16286 */;

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16270(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16266.String(SymbolResult);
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
        tmp2Result = _mod16286;
      }
      if (tmp2Result) {
        tmp2Result = _mod16286 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;