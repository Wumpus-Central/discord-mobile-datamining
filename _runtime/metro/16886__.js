// === Module 16886: ? ===

// Module 16886
import _mod16867 from "module_16867" /* 16867 */;
import _mod16871 from "module_16871" /* 16871 */;
import _mod16887 from "module_16887" /* 16887 */;

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16871(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16867.String(SymbolResult);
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
        tmp2Result = _mod16887;
      }
      if (tmp2Result) {
        tmp2Result = _mod16887 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;