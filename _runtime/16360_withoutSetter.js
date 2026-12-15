// _runtime/16360_withoutSetter.js
import _mod16346 from "metro/16346__.js";
import _mod16361 from "metro/16361__.js";
import _mod16365 from "metro/16365__.js";
import sum from "16368_sum.js";
import _mod16369 from "metro/16369__.js";
import prop from "metro/16364__.js";

let closure_2 = _mod16361("wks");
let _Symbol = _mod16346.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16346.Symbol;
  const tmp2 = _Symbol.for || _mod16346.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16346.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16369(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16365) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16369;
    }
    _Symbol = _mod16346.Symbol;
    tmp5 = _Symbol[arg0];
  }
};
