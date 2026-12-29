// _runtime/16797_withoutSetter.js
import _mod16783 from "metro/16783__.js";
import _mod16798 from "metro/16798__.js";
import _mod16802 from "metro/16802__.js";
import sum from "16805_sum.js";
import _mod16806 from "metro/16806__.js";
import prop from "metro/16801__.js";

let closure_2 = _mod16798("wks");
let _Symbol = _mod16783.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16783.Symbol;
  const tmp2 = _Symbol.for || _mod16783.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16783.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16806(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16802) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16806;
    }
    _Symbol = _mod16783.Symbol;
    tmp5 = _Symbol[arg0];
  }
};
