// === Module 16165: withoutSetter ===

// Module 16165 (withoutSetter)
import _mod16151 from "module_16151" /* 16151 */;
import _mod16166 from "module_16166" /* 16166 */;
import _mod16170 from "module_16170" /* 16170 */;
import sum from "sum" /* 16173 */;
import _mod16174 from "module_16174" /* 16174 */;
import prop from "module_16169" /* 16169 */;

let closure_2 = _mod16166("wks");
let _Symbol = _mod16151.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16151.Symbol;
  const tmp2 = _Symbol.for || _mod16151.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16151.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16174(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16170) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16174;
    }
    _Symbol = _mod16151.Symbol;
    tmp5 = _Symbol[arg0];
  }
};