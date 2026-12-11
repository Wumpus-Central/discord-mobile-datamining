// _runtime/16234_withoutSetter.js
import _mod16220 from "metro/16220__.js";
import _mod16235 from "metro/16235__.js";
import _mod16239 from "metro/16239__.js";
import sum from "16242_sum.js";
import _mod16243 from "metro/16243__.js";
import prop from "metro/16238__.js";

let closure_2 = _mod16235("wks");
let _Symbol = _mod16220.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16220.Symbol;
  const tmp2 = _Symbol.for || _mod16220.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16220.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16243(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16239) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16243;
    }
    _Symbol = _mod16220.Symbol;
    tmp5 = _Symbol[arg0];
  }
};
