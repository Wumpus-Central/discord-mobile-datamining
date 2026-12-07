// === Module 16152: withoutSetter ===

// Module 16152 (withoutSetter)
import _mod16138 from "module_16138" /* 16138 */;
import _mod16153 from "module_16153" /* 16153 */;
import _mod16157 from "module_16157" /* 16157 */;
import sum from "sum" /* 16160 */;
import _mod16161 from "module_16161" /* 16161 */;
import prop from "module_16156" /* 16156 */;

let closure_2 = _mod16153("wks");
let _Symbol = _mod16138.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16138.Symbol;
  const tmp2 = _Symbol.for || _mod16138.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16138.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16161(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16157) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16161;
    }
    _Symbol = _mod16138.Symbol;
    tmp5 = _Symbol[arg0];
  }
};