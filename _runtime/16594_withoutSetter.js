// === Module 16594: withoutSetter ===

// Module 16594 (withoutSetter)
import _mod16580 from "module_16580" /* 16580 */;
import _mod16595 from "module_16595" /* 16595 */;
import _mod16599 from "module_16599" /* 16599 */;
import sum from "sum" /* 16602 */;
import _mod16603 from "module_16603" /* 16603 */;
import prop from "module_16598" /* 16598 */;

let closure_2 = _mod16595("wks");
let _Symbol = _mod16580.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16580.Symbol;
  const tmp2 = _Symbol.for || _mod16580.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16580.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16603(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16599) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16603;
    }
    _Symbol = _mod16580.Symbol;
    tmp5 = _Symbol[arg0];
  }
};