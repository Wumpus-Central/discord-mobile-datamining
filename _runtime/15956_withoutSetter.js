// === Module 15956: withoutSetter ===

// Module 15956 (withoutSetter)
import _mod15942 from "module_15942" /* 15942 */;
import _mod15957 from "module_15957" /* 15957 */;
import _mod15961 from "module_15961" /* 15961 */;
import sum from "sum" /* 15964 */;
import _mod15965 from "module_15965" /* 15965 */;
import prop from "module_15960" /* 15960 */;

let closure_2 = _mod15957("wks");
let _Symbol = _mod15942.Symbol;
if (prop) {
  let withoutSetter = _Symbol.for || _mod15942.Symbol;
  const tmp2 = _Symbol.for || _mod15942.Symbol;
} else {
  withoutSetter = _Symbol;
  if (_Symbol) {
    withoutSetter = _mod15942.Symbol.withoutSetter;
  }
  if (!withoutSetter) {
    withoutSetter = sum;
  }
}

export default (arg0) => {
  let _Symbol = dependencyMap;
  if (_mod15965(closure_2, arg0)) {
    return closure_2[arg0];
  } else {
    if (!_mod15961) {
      let tmp5 = withoutSetter(`Symbol.${arg0}`);
      closure_2[arg0] = tmp5;
    } else {
      _mod15965;
    }
    _Symbol = _mod15942.Symbol;
    tmp5 = _Symbol[arg0];
  }
};