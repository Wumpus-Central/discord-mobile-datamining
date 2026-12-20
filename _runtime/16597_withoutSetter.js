// _runtime/16597_withoutSetter.js
import _mod16583 from "metro/16583__.js";
import _mod16598 from "metro/16598__.js";
import _mod16602 from "metro/16602__.js";
import sum from "16605_sum.js";
import _mod16606 from "metro/16606__.js";
import prop from "metro/16601__.js";

let closure_2 = _mod16598("wks");
let _Symbol = _mod16583.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16583.Symbol;
  const tmp2 = _Symbol.for || _mod16583.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16583.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16606(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16602) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16606;
    }
    _Symbol = _mod16583.Symbol;
    tmp5 = _Symbol[arg0];
  }
};
