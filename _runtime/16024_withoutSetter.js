// === Module 16024: withoutSetter ===

// Module 16024 (withoutSetter)
import _mod16010 from "module_16010" /* 16010 */;
import _mod16025 from "module_16025" /* 16025 */;
import _mod16029 from "module_16029" /* 16029 */;
import sum from "sum" /* 16032 */;
import _mod16033 from "module_16033" /* 16033 */;
import prop from "module_16028" /* 16028 */;

let closure_2 = _mod16025("wks");
let _Symbol = _mod16010.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16010.Symbol;
  const tmp2 = _Symbol.for || _mod16010.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16010.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16033(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16029) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16033;
    }
    _Symbol = _mod16010.Symbol;
    tmp5 = _Symbol[arg0];
  }
};