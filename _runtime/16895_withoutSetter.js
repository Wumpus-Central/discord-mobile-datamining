// === Module 16895: withoutSetter ===

// Module 16895 (withoutSetter)
import _mod16881 from "module_16881" /* 16881 */;
import _mod16896 from "module_16896" /* 16896 */;
import _mod16900 from "module_16900" /* 16900 */;
import sum from "sum" /* 16903 */;
import _mod16904 from "module_16904" /* 16904 */;
import prop from "module_16899" /* 16899 */;

let closure_2 = _mod16896("wks");
let _Symbol = _mod16881.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16881.Symbol;
  const tmp2 = _Symbol.for || _mod16881.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16881.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16904(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16900) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16904;
    }
    _Symbol = _mod16881.Symbol;
    tmp5 = _Symbol[arg0];
  }
};