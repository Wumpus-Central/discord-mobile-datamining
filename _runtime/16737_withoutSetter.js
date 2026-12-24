// === Module 16737: withoutSetter ===

// Module 16737 (withoutSetter)
import _mod16723 from "module_16723" /* 16723 */;
import _mod16738 from "module_16738" /* 16738 */;
import _mod16742 from "module_16742" /* 16742 */;
import sum from "sum" /* 16745 */;
import _mod16746 from "module_16746" /* 16746 */;
import prop from "module_16741" /* 16741 */;

let closure_2 = _mod16738("wks");
let _Symbol = _mod16723.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16723.Symbol;
  const tmp2 = _Symbol.for || _mod16723.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16723.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16746(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16742) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16746;
    }
    _Symbol = _mod16723.Symbol;
    tmp5 = _Symbol[arg0];
  }
};