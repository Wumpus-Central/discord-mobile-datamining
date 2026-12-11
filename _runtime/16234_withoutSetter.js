// === Module 16234: withoutSetter ===

// Module 16234 (withoutSetter)
import _mod16220 from "module_16220" /* 16220 */;
import _mod16235 from "module_16235" /* 16235 */;
import _mod16239 from "module_16239" /* 16239 */;
import sum from "sum" /* 16242 */;
import _mod16243 from "module_16243" /* 16243 */;
import prop from "module_16238" /* 16238 */;

let closure_2 = _mod16235("wks");
let _Symbol = _mod16220.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16220.Symbol;
  const tmp2 = _Symbol.for || _mod16220.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16220.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16243(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16239) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16243;
    }
    _Symbol = _mod16220.Symbol;
    tmp5 = _Symbol[arg0];
  }
};