// === Module 16365: ? ===

// Module 16365
import _mod16346 from "module_16346" /* 16346 */;
import _mod16350 from "module_16350" /* 16350 */;
import _mod16366 from "module_16366" /* 16366 */;

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16350(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16346.String(SymbolResult);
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
        tmp2Result = _mod16366;
      }
      if (tmp2Result) {
        tmp2Result = _mod16366 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;