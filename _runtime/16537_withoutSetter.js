// _runtime/16537_withoutSetter.js
import _mod16523 from "metro/16523__.js";
import _mod16538 from "metro/16538__.js";
import _mod16542 from "metro/16542__.js";
import sum from "16545_sum.js";
import _mod16546 from "metro/16546__.js";
import prop from "metro/16541__.js";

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
