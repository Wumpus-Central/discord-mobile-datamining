// === Module 16419: ? ===

// Module 16419
import _mod16400 from "module_16400" /* 16400 */;
import _mod16404 from "module_16404" /* 16404 */;
import _mod16420 from "module_16420" /* 16420 */;

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16404(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16400.String(SymbolResult);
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
        tmp2Result = _mod16420;
      }
      if (tmp2Result) {
        tmp2Result = _mod16420 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;