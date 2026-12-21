// === Module 16607: ? ===

// Module 16607
import _mod16588 from "module_16588" /* 16588 */;
import _mod16592 from "module_16592" /* 16592 */;
import _mod16608 from "module_16608" /* 16608 */;

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16592(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16588.String(SymbolResult);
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
        tmp2Result = _mod16608;
      }
      if (tmp2Result) {
        tmp2Result = _mod16608 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;