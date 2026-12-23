// === Module 16725: withoutSetter ===

// Module 16725 (withoutSetter)
import _mod16711 from "module_16711" /* 16711 */;
import _mod16726 from "module_16726" /* 16726 */;
import _mod16730 from "module_16730" /* 16730 */;
import sum from "sum" /* 16733 */;
import _mod16734 from "module_16734" /* 16734 */;
import prop from "module_16729" /* 16729 */;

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