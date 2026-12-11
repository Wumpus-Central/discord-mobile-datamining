// _runtime/16252_withoutSetter.js
import _mod16238 from "metro/16238__.js";
import _mod16253 from "metro/16253__.js";
import _mod16257 from "metro/16257__.js";
import sum from "16260_sum.js";
import _mod16261 from "metro/16261__.js";
import prop from "metro/16256__.js";

let closure_2 = _mod16253("wks");
let _Symbol = _mod16238.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16238.Symbol;
  const tmp2 = _Symbol.for || _mod16238.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16238.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16261(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16257) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16261;
    }
    _Symbol = _mod16238.Symbol;
    tmp5 = _Symbol[arg0];
  }
};
