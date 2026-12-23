// === Module 16732: ? ===

// Module 16732
import _mod16713 from "module_16713" /* 16713 */;
import _mod16717 from "module_16717" /* 16717 */;
import _mod16733 from "module_16733" /* 16733 */;

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16717(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16713.String(SymbolResult);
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
        tmp2Result = _mod16733;
      }
      if (tmp2Result) {
        tmp2Result = _mod16733 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;