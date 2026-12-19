// === Module 16599: ? ===

// Module 16599
import _mod16580 from "module_16580" /* 16580 */;
import _mod16584 from "module_16584" /* 16584 */;
import _mod16600 from "module_16600" /* 16600 */;

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16584(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16580.String(SymbolResult);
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
        tmp2Result = _mod16600;
      }
      if (tmp2Result) {
        tmp2Result = _mod16600 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;