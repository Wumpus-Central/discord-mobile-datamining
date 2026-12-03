// === Module 15906: ? ===

// Module 15906
import _mod15887 from "module_15887" /* 15887 */;
import _mod15891 from "module_15891" /* 15891 */;
import _mod15907 from "module_15907" /* 15907 */;

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod15891(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod15887.String(SymbolResult);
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
        tmp2Result = _mod15907;
      }
      if (tmp2Result) {
        tmp2Result = _mod15907 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;