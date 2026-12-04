// === Module 16030: ? ===

// Module 16030
import _mod16011 from "module_16011" /* 16011 */;
import _mod16015 from "module_16015" /* 16015 */;
import _mod16031 from "module_16031" /* 16031 */;

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16015(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16011.String(SymbolResult);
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
        tmp2Result = _mod16031;
      }
      if (tmp2Result) {
        tmp2Result = _mod16031 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;