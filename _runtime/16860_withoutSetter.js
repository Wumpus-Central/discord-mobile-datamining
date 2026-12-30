// === Module 16860: withoutSetter ===

// Module 16860 (withoutSetter)
import _mod16846 from "module_16846" /* 16846 */;
import _mod16861 from "module_16861" /* 16861 */;
import _mod16865 from "module_16865" /* 16865 */;
import sum from "sum" /* 16868 */;
import _mod16869 from "module_16869" /* 16869 */;
import prop from "module_16864" /* 16864 */;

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