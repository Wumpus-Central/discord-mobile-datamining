// _runtime/16280_withoutSetter.js
import _mod16266 from "metro/16266__.js";
import _mod16281 from "metro/16281__.js";
import _mod16285 from "metro/16285__.js";
import sum from "16288_sum.js";
import _mod16289 from "metro/16289__.js";
import prop from "metro/16284__.js";

let closure_2 = _mod16281("wks");
let _Symbol = _mod16266.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16266.Symbol;
  const tmp2 = _Symbol.for || _mod16266.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16266.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16289(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16285) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16289;
    }
    _Symbol = _mod16266.Symbol;
    tmp5 = _Symbol[arg0];
  }
};
