// _runtime/16024_withoutSetter.js
import _mod16010 from "metro/16010__.js";
import _mod16025 from "metro/16025__.js";
import _mod16029 from "metro/16029__.js";
import sum from "16032_sum.js";
import _mod16033 from "metro/16033__.js";
import prop from "metro/16028__.js";

let closure_2 = _mod16025("wks");
let _Symbol = _mod16010.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16010.Symbol;
  const tmp2 = _Symbol.for || _mod16010.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16010.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16033(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16029) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16033;
    }
    _Symbol = _mod16010.Symbol;
    tmp5 = _Symbol[arg0];
  }
};
