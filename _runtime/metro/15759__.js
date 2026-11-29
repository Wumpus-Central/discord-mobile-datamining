// === Module 15759: ? ===

// Module 15759
import _mod15740 from "module_15740" /* 15740 */;
import _mod15744 from "module_15744" /* 15744 */;
import _mod15760 from "module_15760" /* 15760 */;

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod15744(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod15740.String(SymbolResult);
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
        tmp2Result = _mod15760;
      }
      if (tmp2Result) {
        tmp2Result = _mod15760 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;