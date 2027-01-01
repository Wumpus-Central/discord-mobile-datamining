// === Module 16900: ? ===

// Module 16900
import _mod16881 from "module_16881" /* 16881 */;
import _mod16885 from "module_16885" /* 16885 */;
import _mod16901 from "module_16901" /* 16901 */;

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16885(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16881.String(SymbolResult);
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
        tmp2Result = _mod16901;
      }
      if (tmp2Result) {
        tmp2Result = _mod16901 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;