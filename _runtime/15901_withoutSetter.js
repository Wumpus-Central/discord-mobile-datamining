// === Module 15901: withoutSetter ===

// Module 15901 (withoutSetter)
import _mod15887 from "module_15887" /* 15887 */;
import _mod15902 from "module_15902" /* 15902 */;
import _mod15906 from "module_15906" /* 15906 */;
import sum from "sum" /* 15909 */;
import _mod15910 from "module_15910" /* 15910 */;
import prop from "module_15905" /* 15905 */;

let closure_2 = _mod15902("wks");
let _Symbol = _mod15887.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod15887.Symbol;
  const tmp2 = _Symbol.for || _mod15887.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod15887.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod15910(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod15906) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod15910;
    }
    _Symbol = _mod15887.Symbol;
    tmp5 = _Symbol[arg0];
  }
};