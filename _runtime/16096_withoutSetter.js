// _runtime/16096_withoutSetter.js
import _mod16082 from "metro/16082__.js";
import _mod16097 from "metro/16097__.js";
import _mod16101 from "metro/16101__.js";
import sum from "16104_sum.js";
import _mod16105 from "metro/16105__.js";
import prop from "metro/16100__.js";

let closure_2 = _mod16097("wks");
let _Symbol = _mod16082.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16082.Symbol;
  const tmp2 = _Symbol.for || _mod16082.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16082.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16105(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16101) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16105;
    }
    _Symbol = _mod16082.Symbol;
    tmp5 = _Symbol[arg0];
  }
};
