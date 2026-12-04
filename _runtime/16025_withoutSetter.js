// === Module 16025: withoutSetter ===

// Module 16025 (withoutSetter)
import _mod16011 from "module_16011" /* 16011 */;
import _mod16026 from "module_16026" /* 16026 */;
import _mod16030 from "module_16030" /* 16030 */;
import sum from "sum" /* 16033 */;
import _mod16034 from "module_16034" /* 16034 */;
import prop from "module_16029" /* 16029 */;

let closure_2 = _mod16026("wks");
let _Symbol = _mod16011.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16011.Symbol;
  const tmp2 = _Symbol.for || _mod16011.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16011.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16034(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16030) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16034;
    }
    _Symbol = _mod16011.Symbol;
    tmp5 = _Symbol[arg0];
  }
};