// === Module 16096: withoutSetter ===

// Module 16096 (withoutSetter)
import _mod16082 from "module_16082" /* 16082 */;
import _mod16097 from "module_16097" /* 16097 */;
import _mod16101 from "module_16101" /* 16101 */;
import sum from "sum" /* 16104 */;
import _mod16105 from "module_16105" /* 16105 */;
import prop from "module_16100" /* 16100 */;

let closure_2 = _mod16097("wks");
let _Symbol = _mod16082.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16082.Symbol;
  const tmp2 = _Symbol.for || _mod16082.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16082.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16105(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16101) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16105;
    }
    _Symbol = _mod16082.Symbol;
    tmp5 = _Symbol[arg0];
  }
};