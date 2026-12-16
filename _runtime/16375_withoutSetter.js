// _runtime/16375_withoutSetter.js
import _mod16361 from "metro/16361__.js";
import _mod16376 from "metro/16376__.js";
import _mod16380 from "metro/16380__.js";
import sum from "16383_sum.js";
import _mod16384 from "metro/16384__.js";
import prop from "metro/16379__.js";

let closure_2 = _mod16376("wks");
let _Symbol = _mod16361.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16361.Symbol;
  const tmp2 = _Symbol.for || _mod16361.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16361.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16384(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16380) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16384;
    }
    _Symbol = _mod16361.Symbol;
    tmp5 = _Symbol[arg0];
  }
};
