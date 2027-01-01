// _runtime/16895_withoutSetter.js
import _mod16881 from "metro/16881__.js";
import _mod16896 from "metro/16896__.js";
import _mod16900 from "metro/16900__.js";
import sum from "16903_sum.js";
import _mod16904 from "metro/16904__.js";
import prop from "metro/16899__.js";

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
