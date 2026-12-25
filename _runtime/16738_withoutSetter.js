// === Module 16738: withoutSetter ===

// Module 16738 (withoutSetter)
import _mod16724 from "module_16724" /* 16724 */;
import _mod16739 from "module_16739" /* 16739 */;
import _mod16743 from "module_16743" /* 16743 */;
import sum from "sum" /* 16746 */;
import _mod16747 from "module_16747" /* 16747 */;
import prop from "module_16742" /* 16742 */;

let closure_2 = _mod16739("wks");
let _Symbol = _mod16724.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16724.Symbol;
  const tmp2 = _Symbol.for || _mod16724.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16724.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16747(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16743) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16747;
    }
    _Symbol = _mod16724.Symbol;
    tmp5 = _Symbol[arg0];
  }
};