// === Module 16375: withoutSetter ===

// Module 16375 (withoutSetter)
import _mod16361 from "module_16361" /* 16361 */;
import _mod16376 from "module_16376" /* 16376 */;
import _mod16380 from "module_16380" /* 16380 */;
import sum from "sum" /* 16383 */;
import _mod16384 from "module_16384" /* 16384 */;
import prop from "module_16379" /* 16379 */;

let closure_2 = _mod16376("wks");
let _Symbol = _mod16361.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16361.Symbol;
  const tmp2 = _Symbol.for || _mod16361.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16361.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16384(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16380) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16384;
    }
    _Symbol = _mod16361.Symbol;
    tmp5 = _Symbol[arg0];
  }
};