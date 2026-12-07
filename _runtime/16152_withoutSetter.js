// _runtime/16152_withoutSetter.js
import _mod16138 from "metro/16138__.js";
import _mod16153 from "metro/16153__.js";
import _mod16157 from "metro/16157__.js";
import sum from "16160_sum.js";
import _mod16161 from "metro/16161__.js";
import prop from "metro/16156__.js";

let closure_2 = _mod16153("wks");
let _Symbol = _mod16138.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16138.Symbol;
  const tmp2 = _Symbol.for || _mod16138.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16138.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16161(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16157) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16161;
    }
    _Symbol = _mod16138.Symbol;
    tmp5 = _Symbol[arg0];
  }
};
