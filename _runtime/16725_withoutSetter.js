// _runtime/16725_withoutSetter.js
import _mod16711 from "metro/16711__.js";
import _mod16726 from "metro/16726__.js";
import _mod16730 from "metro/16730__.js";
import sum from "16733_sum.js";
import _mod16734 from "metro/16734__.js";
import prop from "metro/16729__.js";

let closure_2 = _mod16726("wks");
let _Symbol = _mod16711.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16711.Symbol;
  const tmp2 = _Symbol.for || _mod16711.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16711.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16734(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16730) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16734;
    }
    _Symbol = _mod16711.Symbol;
    tmp5 = _Symbol[arg0];
  }
};
