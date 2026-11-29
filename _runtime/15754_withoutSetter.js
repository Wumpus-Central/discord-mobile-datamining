// === Module 15754: withoutSetter ===

// Module 15754 (withoutSetter)
import _mod15740 from "module_15740" /* 15740 */;
import _mod15755 from "module_15755" /* 15755 */;
import _mod15759 from "module_15759" /* 15759 */;
import sum from "sum" /* 15762 */;
import _mod15763 from "module_15763" /* 15763 */;
import prop from "module_15758" /* 15758 */;

let closure_2 = _mod15755("wks");
let _Symbol = _mod15740.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod15740.Symbol;
  const tmp2 = _Symbol.for || _mod15740.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod15740.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod15763(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod15759) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod15763;
    }
    _Symbol = _mod15740.Symbol;
    tmp5 = _Symbol[arg0];
  }
};