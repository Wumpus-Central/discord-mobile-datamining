// === Module 16414: withoutSetter ===

// Module 16414 (withoutSetter)
import _mod16400 from "module_16400" /* 16400 */;
import _mod16415 from "module_16415" /* 16415 */;
import _mod16419 from "module_16419" /* 16419 */;
import sum from "sum" /* 16422 */;
import _mod16423 from "module_16423" /* 16423 */;
import prop from "module_16418" /* 16418 */;

let closure_2 = _mod16415("wks");
let _Symbol = _mod16400.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16400.Symbol;
  const tmp2 = _Symbol.for || _mod16400.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16400.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16423(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16419) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16423;
    }
    _Symbol = _mod16400.Symbol;
    tmp5 = _Symbol[arg0];
  }
};