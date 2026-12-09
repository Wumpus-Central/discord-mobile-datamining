// === Module 16197: ? ===

// Module 16197
import _mod16178 from "module_16178" /* 16178 */;
import _mod16182 from "module_16182" /* 16182 */;
import _mod16198 from "module_16198" /* 16198 */;

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16182(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16178.String(SymbolResult);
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
        tmp2Result = _mod16198;
      }
      if (tmp2Result) {
        tmp2Result = _mod16198 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;