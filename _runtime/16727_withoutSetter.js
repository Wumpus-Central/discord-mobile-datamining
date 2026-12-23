// === Module 16727: withoutSetter ===

// Module 16727 (withoutSetter)
import _mod16713 from "module_16713" /* 16713 */;
import _mod16728 from "module_16728" /* 16728 */;
import _mod16732 from "module_16732" /* 16732 */;
import sum from "sum" /* 16735 */;
import _mod16736 from "module_16736" /* 16736 */;
import prop from "module_16731" /* 16731 */;

let closure_2 = _mod16728("wks");
let _Symbol = _mod16713.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16713.Symbol;
  const tmp2 = _Symbol.for || _mod16713.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16713.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16736(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16732) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16736;
    }
    _Symbol = _mod16713.Symbol;
    tmp5 = _Symbol[arg0];
  }
};