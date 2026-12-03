// === Module 15961: ? ===

// Module 15961
import _mod15942 from "module_15942" /* 15942 */;
import _mod15946 from "module_15946" /* 15946 */;
import _mod15962 from "module_15962" /* 15962 */;

let prop = Object.getOwnPropertySymbols;
if (prop) {
  prop = !_mod15946(() => {
    const SymbolResult = Symbol("symbol detection");
    const StringResult = _mod15942.String(SymbolResult);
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
        tmp2Result = _mod15962;
      }
      if (tmp2Result) {
        tmp2Result = _mod15962 < 41;
      }
      tmp5 = tmp2Result;
    }
    return tmp5;
  });
}

export default prop;