// _runtime/16284_withoutSetter.js
import _mod16270 from "metro/16270__.js";
import _mod16285 from "metro/16285__.js";
import _mod16289 from "metro/16289__.js";
import sum from "16292_sum.js";
import _mod16293 from "metro/16293__.js";
import prop from "metro/16288__.js";

let closure_2 = _mod16285("wks");
let _Symbol = _mod16270.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16270.Symbol;
  const tmp2 = _Symbol.for || _mod16270.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16270.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16293(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16289) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16293;
    }
    _Symbol = _mod16270.Symbol;
    tmp5 = _Symbol[arg0];
  }
};
