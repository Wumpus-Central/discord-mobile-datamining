// _runtime/16881_withoutSetter.js
import _mod16867 from "metro/16867__.js";
import _mod16882 from "metro/16882__.js";
import _mod16886 from "metro/16886__.js";
import sum from "16889_sum.js";
import _mod16890 from "metro/16890__.js";
import prop from "metro/16885__.js";

let closure_2 = _mod16882("wks");
let _Symbol = _mod16867.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16867.Symbol;
  const tmp2 = _Symbol.for || _mod16867.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16867.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16890(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16886) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16890;
    }
    _Symbol = _mod16867.Symbol;
    tmp5 = _Symbol[arg0];
  }
};
