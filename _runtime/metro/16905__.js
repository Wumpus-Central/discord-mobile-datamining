// === Module 16905: ? ===

// Module 16905
import _mod16886 from "module_16886" /* 16886 */;
import _mod16890 from "module_16890" /* 16890 */;
import _mod16906 from "module_16906" /* 16906 */;

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16890(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16886.String(SymbolResult);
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
        tmp2Result = _mod16906;
      }
      if (tmp2Result) {
        tmp2Result = _mod16906 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;