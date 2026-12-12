// === Module 16280: withoutSetter ===

// Module 16280 (withoutSetter)
import _mod16266 from "module_16266" /* 16266 */;
import _mod16281 from "module_16281" /* 16281 */;
import _mod16285 from "module_16285" /* 16285 */;
import sum from "sum" /* 16288 */;
import _mod16289 from "module_16289" /* 16289 */;
import prop from "module_16284" /* 16284 */;

let closure_2 = _mod16281("wks");
let _Symbol = _mod16266.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16266.Symbol;
  const tmp2 = _Symbol.for || _mod16266.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16266.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16289(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16285) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16289;
    }
    _Symbol = _mod16266.Symbol;
    tmp5 = _Symbol[arg0];
  }
};