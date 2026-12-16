// _runtime/16373_withoutSetter.js
import _mod16359 from "metro/16359__.js";
import _mod16374 from "metro/16374__.js";
import _mod16378 from "metro/16378__.js";
import sum from "16381_sum.js";
import _mod16382 from "metro/16382__.js";
import prop from "metro/16377__.js";

let closure_2 = _mod16374("wks");
let _Symbol = _mod16359.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16359.Symbol;
  const tmp2 = _Symbol.for || _mod16359.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16359.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16382(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16378) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16382;
    }
    _Symbol = _mod16359.Symbol;
    tmp5 = _Symbol[arg0];
  }
};
