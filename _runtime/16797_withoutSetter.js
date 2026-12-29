// === Module 16797: withoutSetter ===

// Module 16797 (withoutSetter)
import _mod16783 from "module_16783" /* 16783 */;
import _mod16798 from "module_16798" /* 16798 */;
import _mod16802 from "module_16802" /* 16802 */;
import sum from "sum" /* 16805 */;
import _mod16806 from "module_16806" /* 16806 */;
import prop from "module_16801" /* 16801 */;

let closure_2 = _mod16798("wks");
let _Symbol = _mod16783.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16783.Symbol;
  const tmp2 = _Symbol.for || _mod16783.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16783.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16806(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16802) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16806;
    }
    _Symbol = _mod16783.Symbol;
    tmp5 = _Symbol[arg0];
  }
};