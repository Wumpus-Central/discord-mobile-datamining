// _runtime/16165_withoutSetter.js
import _mod16151 from "metro/16151__.js";
import _mod16166 from "metro/16166__.js";
import _mod16170 from "metro/16170__.js";
import sum from "16173_sum.js";
import _mod16174 from "metro/16174__.js";
import prop from "metro/16169__.js";

let closure_2 = _mod16166("wks");
let _Symbol = _mod16151.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16151.Symbol;
  const tmp2 = _Symbol.for || _mod16151.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16151.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16174(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16170) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16174;
    }
    _Symbol = _mod16151.Symbol;
    tmp5 = _Symbol[arg0];
  }
};
