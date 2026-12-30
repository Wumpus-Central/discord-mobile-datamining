// === Module 16865: ? ===

// Module 16865
import _mod16846 from "module_16846" /* 16846 */;
import _mod16850 from "module_16850" /* 16850 */;
import _mod16866 from "module_16866" /* 16866 */;

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod16850(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod16846.String(SymbolResult);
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
        tmp2Result = _mod16866;
      }
      if (tmp2Result) {
        tmp2Result = _mod16866 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;