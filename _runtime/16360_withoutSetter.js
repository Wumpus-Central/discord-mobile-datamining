// === Module 16360: withoutSetter ===

// Module 16360 (withoutSetter)
import _mod16346 from "module_16346" /* 16346 */;
import _mod16361 from "module_16361" /* 16361 */;
import _mod16365 from "module_16365" /* 16365 */;
import sum from "sum" /* 16368 */;
import _mod16369 from "module_16369" /* 16369 */;
import prop from "module_16364" /* 16364 */;

let closure_2 = _mod16361("wks");
let _Symbol = _mod16346.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16346.Symbol;
  const tmp2 = _Symbol.for || _mod16346.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16346.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16369(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16365) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16369;
    }
    _Symbol = _mod16346.Symbol;
    tmp5 = _Symbol[arg0];
  }
};