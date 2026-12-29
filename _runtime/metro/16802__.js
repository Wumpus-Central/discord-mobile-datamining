// === Module 16802: ? ===

// Module 16802
import _mod16783 from "module_16783" /* 16783 */;
import _mod16787 from "module_16787" /* 16787 */;
import _mod16803 from "module_16803" /* 16803 */;

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16787(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16783.String(SymbolResult);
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
        tmp2Result = _mod16803;
      }
      if (tmp2Result) {
        tmp2Result = _mod16803 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;