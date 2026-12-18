// === Module 16542: ? ===

// Module 16542
import _mod16523 from "module_16523" /* 16523 */;
import _mod16527 from "module_16527" /* 16527 */;
import _mod16543 from "module_16543" /* 16543 */;

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16527(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16523.String(SymbolResult);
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
        tmp2Result = _mod16543;
      }
      if (tmp2Result) {
        tmp2Result = _mod16543 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;