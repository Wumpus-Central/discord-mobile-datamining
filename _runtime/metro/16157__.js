// === Module 16157: ? ===

// Module 16157
import _mod16138 from "module_16138" /* 16138 */;
import _mod16142 from "module_16142" /* 16142 */;
import _mod16158 from "module_16158" /* 16158 */;

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16142(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16138.String(SymbolResult);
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
        tmp2Result = _mod16158;
      }
      if (tmp2Result) {
        tmp2Result = _mod16158 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;