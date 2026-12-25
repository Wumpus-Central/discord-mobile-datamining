// _runtime/16738_withoutSetter.js
import _mod16724 from "metro/16724__.js";
import _mod16739 from "metro/16739__.js";
import _mod16743 from "metro/16743__.js";
import sum from "16746_sum.js";
import _mod16747 from "metro/16747__.js";
import prop from "metro/16742__.js";

let closure_2 = _mod16739("wks");
let _Symbol = _mod16724.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16724.Symbol;
  const tmp2 = _Symbol.for || _mod16724.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16724.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16747(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16743) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16747;
    }
    _Symbol = _mod16724.Symbol;
    tmp5 = _Symbol[arg0];
  }
};
