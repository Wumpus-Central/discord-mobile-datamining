// _runtime/15901_withoutSetter.js
import _mod15887 from "metro/15887__.js";
import _mod15902 from "metro/15902__.js";
import _mod15906 from "metro/15906__.js";
import sum from "15909_sum.js";
import _mod15910 from "metro/15910__.js";
import prop from "metro/15905__.js";

let closure_2 = _mod15902("wks");
let _Symbol = _mod15887.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod15887.Symbol;
  const tmp2 = _Symbol.for || _mod15887.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod15887.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod15910(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod15906) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod15910;
    }
    _Symbol = _mod15887.Symbol;
    tmp5 = _Symbol[arg0];
  }
};
