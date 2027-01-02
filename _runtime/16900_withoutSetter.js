// === Module 16900: withoutSetter ===

// Module 16900 (withoutSetter)
import _mod16886 from "module_16886" /* 16886 */;
import _mod16901 from "module_16901" /* 16901 */;
import _mod16905 from "module_16905" /* 16905 */;
import sum from "sum" /* 16908 */;
import _mod16909 from "module_16909" /* 16909 */;
import prop from "module_16904" /* 16904 */;

let closure_2 = _mod16901("wks");
let _Symbol = _mod16886.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16886.Symbol;
  const tmp2 = _Symbol.for || _mod16886.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16886.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16909(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16905) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16909;
    }
    _Symbol = _mod16886.Symbol;
    tmp5 = _Symbol[arg0];
  }
};