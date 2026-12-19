// _runtime/16594_withoutSetter.js
import _mod16580 from "metro/16580__.js";
import _mod16595 from "metro/16595__.js";
import _mod16599 from "metro/16599__.js";
import sum from "16602_sum.js";
import _mod16603 from "metro/16603__.js";
import prop from "metro/16598__.js";

let closure_2 = _mod16595("wks");
let _Symbol = _mod16580.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16580.Symbol;
  const tmp2 = _Symbol.for || _mod16580.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16580.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16603(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16599) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16603;
    }
    _Symbol = _mod16580.Symbol;
    tmp5 = _Symbol[arg0];
  }
};
