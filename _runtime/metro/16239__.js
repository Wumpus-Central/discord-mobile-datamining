// === Module 16239: ? ===

// Module 16239
import _mod16220 from "module_16220" /* 16220 */;
import _mod16224 from "module_16224" /* 16224 */;
import _mod16240 from "module_16240" /* 16240 */;

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16224(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16220.String(SymbolResult);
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
        tmp2Result = _mod16240;
      }
      if (tmp2Result) {
        tmp2Result = _mod16240 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;