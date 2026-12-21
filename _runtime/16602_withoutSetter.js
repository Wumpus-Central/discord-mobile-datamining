// === Module 16602: withoutSetter ===

// Module 16602 (withoutSetter)
import _mod16588 from "module_16588" /* 16588 */;
import _mod16603 from "module_16603" /* 16603 */;
import _mod16607 from "module_16607" /* 16607 */;
import sum from "sum" /* 16610 */;
import _mod16611 from "module_16611" /* 16611 */;
import prop from "module_16606" /* 16606 */;

let closure_2 = _mod16603("wks");
let _Symbol = _mod16588.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod16588.Symbol;
  const tmp2 = _Symbol.for || _mod16588.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod16588.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod16611(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod16607) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod16611;
    }
    _Symbol = _mod16588.Symbol;
    tmp5 = _Symbol[arg0];
  }
};