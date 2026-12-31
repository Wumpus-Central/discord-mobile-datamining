// === Module 16881: withoutSetter ===

// Module 16881 (withoutSetter)
import _mod16867 from "module_16867" /* 16867 */;
import _mod16882 from "module_16882" /* 16882 */;
import _mod16886 from "module_16886" /* 16886 */;
import sum from "sum" /* 16889 */;
import _mod16890 from "module_16890" /* 16890 */;
import prop from "module_16885" /* 16885 */;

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