// === Module 16192: withoutSetter ===

// Module 16192 (withoutSetter)
import _mod16178 from "module_16178" /* 16178 */;
import _mod16193 from "module_16193" /* 16193 */;
import _mod16197 from "module_16197" /* 16197 */;
import sum from "sum" /* 16200 */;
import _mod16201 from "module_16201" /* 16201 */;
import prop from "module_16196" /* 16196 */;

let closure_2 = _mod16193("wks");
let _Symbol = _mod16178.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16178.Symbol;
  const tmp2 = _Symbol.for || _mod16178.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16178.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16201(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16197) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16201;
    }
    _Symbol = _mod16178.Symbol;
    tmp5 = _Symbol[arg0];
  }
};