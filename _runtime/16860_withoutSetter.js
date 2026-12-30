// _runtime/16860_withoutSetter.js
import _mod16846 from "metro/16846__.js";
import _mod16861 from "metro/16861__.js";
import _mod16865 from "metro/16865__.js";
import sum from "16868_sum.js";
import _mod16869 from "metro/16869__.js";
import prop from "metro/16864__.js";

let closure_2 = _mod16861("wks");
let _Symbol = _mod16846.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16846.Symbol;
  const tmp2 = _Symbol.for || _mod16846.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16846.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16869(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16865) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16869;
    }
    _Symbol = _mod16846.Symbol;
    tmp5 = _Symbol[arg0];
  }
};
