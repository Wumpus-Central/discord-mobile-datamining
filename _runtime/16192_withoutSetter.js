// _runtime/16192_withoutSetter.js
import _mod16178 from "metro/16178__.js";
import _mod16193 from "metro/16193__.js";
import _mod16197 from "metro/16197__.js";
import sum from "16200_sum.js";
import _mod16201 from "metro/16201__.js";
import prop from "metro/16196__.js";

let closure_2 = _mod16193("wks");
let _Symbol = _mod16178.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16178.Symbol;
  const tmp2 = _Symbol.for || _mod16178.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16178.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16201(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16197) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16201;
    }
    _Symbol = _mod16178.Symbol;
    tmp5 = _Symbol[arg0];
  }
};
