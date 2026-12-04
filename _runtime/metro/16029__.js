// === Module 16029: ? ===

// Module 16029
import _mod16010 from "module_16010" /* 16010 */;
import _mod16014 from "module_16014" /* 16014 */;
import _mod16030 from "module_16030" /* 16030 */;

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16014(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16010.String(SymbolResult);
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
        tmp2Result = _mod16030;
      }
      if (tmp2Result) {
        tmp2Result = _mod16030 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;