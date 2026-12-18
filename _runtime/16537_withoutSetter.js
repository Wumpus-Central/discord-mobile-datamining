// === Module 16537: withoutSetter ===

// Module 16537 (withoutSetter)
import _mod16523 from "module_16523" /* 16523 */;
import _mod16538 from "module_16538" /* 16538 */;
import _mod16542 from "module_16542" /* 16542 */;
import sum from "sum" /* 16545 */;
import _mod16546 from "module_16546" /* 16546 */;
import prop from "module_16541" /* 16541 */;

let closure_2 = _mod16538("wks");
let _Symbol = _mod16523.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16523.Symbol;
  const tmp2 = _Symbol.for || _mod16523.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16523.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16546(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16542) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16546;
    }
    _Symbol = _mod16523.Symbol;
    tmp5 = _Symbol[arg0];
  }
};