// === Module 16380: ? ===

// Module 16380
import _mod16361 from "module_16361" /* 16361 */;
import _mod16365 from "module_16365" /* 16365 */;
import _mod16381 from "module_16381" /* 16381 */;

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16365(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16361.String(SymbolResult);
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
        tmp2Result = _mod16381;
      }
      if (tmp2Result) {
        tmp2Result = _mod16381 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;