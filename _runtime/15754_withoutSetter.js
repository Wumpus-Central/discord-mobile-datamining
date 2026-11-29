// _runtime/15754_withoutSetter.js
import _mod15740 from "metro/15740__.js";
import _mod15755 from "metro/15755__.js";
import _mod15759 from "metro/15759__.js";
import sum from "15762_sum.js";
import _mod15763 from "metro/15763__.js";
import prop from "metro/15758__.js";

let closure_2 = _mod15755("wks");
let _Symbol = _mod15740.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod15740.Symbol;
  const tmp2 = _Symbol.for || _mod15740.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod15740.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod15763(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod15759) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod15763;
    }
    _Symbol = _mod15740.Symbol;
    tmp5 = _Symbol[arg0];
  }
};
