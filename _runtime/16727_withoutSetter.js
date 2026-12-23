// _runtime/16727_withoutSetter.js
import _mod16713 from "metro/16713__.js";
import _mod16728 from "metro/16728__.js";
import _mod16732 from "metro/16732__.js";
import sum from "16735_sum.js";
import _mod16736 from "metro/16736__.js";
import prop from "metro/16731__.js";

let closure_2 = _mod16728("wks");
let _Symbol = _mod16713.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16713.Symbol;
  const tmp2 = _Symbol.for || _mod16713.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16713.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16736(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16732) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16736;
    }
    _Symbol = _mod16713.Symbol;
    tmp5 = _Symbol[arg0];
  }
};
