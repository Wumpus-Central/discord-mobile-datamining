// === Module 16281: withoutSetter ===

// Module 16281 (withoutSetter)
import _mod16267 from "module_16267" /* 16267 */;
import _mod16282 from "module_16282" /* 16282 */;
import _mod16286 from "module_16286" /* 16286 */;
import sum from "sum" /* 16289 */;
import _mod16290 from "module_16290" /* 16290 */;
import prop from "module_16285" /* 16285 */;

let closure_2 = _mod16282("wks");
let _Symbol = _mod16267.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16267.Symbol;
  const tmp2 = _Symbol.for || _mod16267.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16267.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16290(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16286) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16290;
    }
    _Symbol = _mod16267.Symbol;
    tmp5 = _Symbol[arg0];
  }
};