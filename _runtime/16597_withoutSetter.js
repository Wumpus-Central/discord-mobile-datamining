// === Module 16597: withoutSetter ===

// Module 16597 (withoutSetter)
import _mod16583 from "module_16583" /* 16583 */;
import _mod16598 from "module_16598" /* 16598 */;
import _mod16602 from "module_16602" /* 16602 */;
import sum from "sum" /* 16605 */;
import _mod16606 from "module_16606" /* 16606 */;
import prop from "module_16601" /* 16601 */;

let closure_2 = _mod16598("wks");
let _Symbol = _mod16583.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16583.Symbol;
  const tmp2 = _Symbol.for || _mod16583.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16583.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16606(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16602) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16606;
    }
    _Symbol = _mod16583.Symbol;
    tmp5 = _Symbol[arg0];
  }
};