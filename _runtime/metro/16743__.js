// === Module 16743: ? ===

// Module 16743
import _mod16724 from "module_16724" /* 16724 */;
import _mod16728 from "module_16728" /* 16728 */;
import _mod16744 from "module_16744" /* 16744 */;

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16728(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16724.String(SymbolResult);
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
        tmp2Result = _mod16744;
      }
      if (tmp2Result) {
        tmp2Result = _mod16744 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;