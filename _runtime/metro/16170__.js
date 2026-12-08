// === Module 16170: ? ===

// Module 16170
import _mod16151 from "module_16151" /* 16151 */;
import _mod16155 from "module_16155" /* 16155 */;
import _mod16171 from "module_16171" /* 16171 */;

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16155(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16151.String(SymbolResult);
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
        tmp2Result = _mod16171;
      }
      if (tmp2Result) {
        tmp2Result = _mod16171 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;