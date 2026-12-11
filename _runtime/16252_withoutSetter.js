// === Module 16252: withoutSetter ===

// Module 16252 (withoutSetter)
import _mod16238 from "module_16238" /* 16238 */;
import _mod16253 from "module_16253" /* 16253 */;
import _mod16257 from "module_16257" /* 16257 */;
import sum from "sum" /* 16260 */;
import _mod16261 from "module_16261" /* 16261 */;
import prop from "module_16256" /* 16256 */;

let closure_2 = _mod16253("wks");
let _Symbol = _mod16238.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16238.Symbol;
  const tmp2 = _Symbol.for || _mod16238.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16238.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16261(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16257) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16261;
    }
    _Symbol = _mod16238.Symbol;
    tmp5 = _Symbol[arg0];
  }
};