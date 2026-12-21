// _runtime/16602_withoutSetter.js
import _mod16588 from "metro/16588__.js";
import _mod16603 from "metro/16603__.js";
import _mod16607 from "metro/16607__.js";
import sum from "16610_sum.js";
import _mod16611 from "metro/16611__.js";
import prop from "metro/16606__.js";

let closure_2 = _mod16603("wks");
let _Symbol = _mod16588.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16588.Symbol;
  const tmp2 = _Symbol.for || _mod16588.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16588.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16611(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16607) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16611;
    }
    _Symbol = _mod16588.Symbol;
    tmp5 = _Symbol[arg0];
  }
};
