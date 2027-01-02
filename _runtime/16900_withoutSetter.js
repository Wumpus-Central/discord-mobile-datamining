// _runtime/16900_withoutSetter.js
import _mod16886 from "metro/16886__.js";
import _mod16901 from "metro/16901__.js";
import _mod16905 from "metro/16905__.js";
import sum from "16908_sum.js";
import _mod16909 from "metro/16909__.js";
import prop from "metro/16904__.js";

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
