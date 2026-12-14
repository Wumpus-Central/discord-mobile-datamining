// === Module 16284: withoutSetter ===

// Module 16284 (withoutSetter)
import _mod16270 from "module_16270" /* 16270 */;
import _mod16285 from "module_16285" /* 16285 */;
import _mod16289 from "module_16289" /* 16289 */;
import sum from "sum" /* 16292 */;
import _mod16293 from "module_16293" /* 16293 */;
import prop from "module_16288" /* 16288 */;

let closure_2 = _mod16285("wks");
let _Symbol = _mod16270.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16270.Symbol;
  const tmp2 = _Symbol.for || _mod16270.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16270.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16293(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16289) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16293;
    }
    _Symbol = _mod16270.Symbol;
    tmp5 = _Symbol[arg0];
  }
};