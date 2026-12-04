// _runtime/16025_withoutSetter.js
import _mod16011 from "metro/16011__.js";
import _mod16026 from "metro/16026__.js";
import _mod16030 from "metro/16030__.js";
import sum from "16033_sum.js";
import _mod16034 from "metro/16034__.js";
import prop from "metro/16029__.js";

let closure_2 = _mod16026("wks");
let _Symbol = _mod16011.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16011.Symbol;
  const tmp2 = _Symbol.for || _mod16011.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16011.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16034(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16030) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16034;
    }
    _Symbol = _mod16011.Symbol;
    tmp5 = _Symbol[arg0];
  }
};
