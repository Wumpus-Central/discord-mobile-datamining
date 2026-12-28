// _runtime/16746_withoutSetter.js
import _mod16732 from "metro/16732__.js";
import _mod16747 from "metro/16747__.js";
import _mod16751 from "metro/16751__.js";
import sum from "16754_sum.js";
import _mod16755 from "metro/16755__.js";
import prop from "metro/16750__.js";

let closure_2 = _mod16747("wks");
let _Symbol = _mod16732.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16732.Symbol;
  const tmp2 = _Symbol.for || _mod16732.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16732.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16755(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16751) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16755;
    }
    _Symbol = _mod16732.Symbol;
    tmp5 = _Symbol[arg0];
  }
};
