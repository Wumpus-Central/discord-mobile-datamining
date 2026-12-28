// === Module 16746: withoutSetter ===

// Module 16746 (withoutSetter)
import _mod16732 from "module_16732" /* 16732 */;
import _mod16747 from "module_16747" /* 16747 */;
import _mod16751 from "module_16751" /* 16751 */;
import sum from "sum" /* 16754 */;
import _mod16755 from "module_16755" /* 16755 */;
import prop from "module_16750" /* 16750 */;

let closure_2 = _mod16747("wks");
let _Symbol = _mod16732.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16732.Symbol;
  const tmp2 = _Symbol.for || _mod16732.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16732.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16755(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16751) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16755;
    }
    _Symbol = _mod16732.Symbol;
    tmp5 = _Symbol[arg0];
  }
};