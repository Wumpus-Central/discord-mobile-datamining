// _runtime/16737_withoutSetter.js
import _mod16723 from "metro/16723__.js";
import _mod16738 from "metro/16738__.js";
import _mod16742 from "metro/16742__.js";
import sum from "16745_sum.js";
import _mod16746 from "metro/16746__.js";
import prop from "metro/16741__.js";

let closure_2 = _mod16738("wks");
let _Symbol = _mod16723.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16723.Symbol;
  const tmp2 = _Symbol.for || _mod16723.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16723.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16746(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16742) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16746;
    }
    _Symbol = _mod16723.Symbol;
    tmp5 = _Symbol[arg0];
  }
};
