// === Module 16257: ? ===

// Module 16257
import _mod16238 from "module_16238" /* 16238 */;
import _mod16242 from "module_16242" /* 16242 */;
import _mod16258 from "module_16258" /* 16258 */;

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16242(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16238.String(SymbolResult);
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
        tmp2Result = _mod16258;
      }
      if (tmp2Result) {
        tmp2Result = _mod16258 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;