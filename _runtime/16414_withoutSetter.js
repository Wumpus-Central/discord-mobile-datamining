// _runtime/16414_withoutSetter.js
import _mod16400 from "metro/16400__.js";
import _mod16415 from "metro/16415__.js";
import _mod16419 from "metro/16419__.js";
import sum from "16422_sum.js";
import _mod16423 from "metro/16423__.js";
import prop from "metro/16418__.js";

let closure_2 = _mod16415("wks");
let _Symbol = _mod16400.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16400.Symbol;
  const tmp2 = _Symbol.for || _mod16400.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16400.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16423(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16419) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16423;
    }
    _Symbol = _mod16400.Symbol;
    tmp5 = _Symbol[arg0];
  }
};
