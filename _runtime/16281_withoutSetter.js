// _runtime/16281_withoutSetter.js
import _mod16267 from "metro/16267__.js";
import _mod16282 from "metro/16282__.js";
import _mod16286 from "metro/16286__.js";
import sum from "16289_sum.js";
import _mod16290 from "metro/16290__.js";
import prop from "metro/16285__.js";

let closure_2 = _mod16282("wks");
let _Symbol = _mod16267.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16267.Symbol;
  const tmp2 = _Symbol.for || _mod16267.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16267.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16290(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16286) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16290;
    }
    _Symbol = _mod16267.Symbol;
    tmp5 = _Symbol[arg0];
  }
};
