// === Module 16602: ? ===

// Module 16602
import _mod16583 from "module_16583" /* 16583 */;
import _mod16587 from "module_16587" /* 16587 */;
import _mod16603 from "module_16603" /* 16603 */;

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16587(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16583.String(SymbolResult);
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
        tmp2Result = _mod16603;
      }
      if (tmp2Result) {
        tmp2Result = _mod16603 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;