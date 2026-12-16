// === Module 16373: withoutSetter ===

// Module 16373 (withoutSetter)
import _mod16359 from "module_16359" /* 16359 */;
import _mod16374 from "module_16374" /* 16374 */;
import _mod16378 from "module_16378" /* 16378 */;
import sum from "sum" /* 16381 */;
import _mod16382 from "module_16382" /* 16382 */;
import prop from "module_16377" /* 16377 */;

let closure_2 = _mod16374("wks");
let _Symbol = _mod16359.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16359.Symbol;
  const tmp2 = _Symbol.for || _mod16359.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16359.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16382(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16378) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16382;
    }
    _Symbol = _mod16359.Symbol;
    tmp5 = _Symbol[arg0];
  }
};