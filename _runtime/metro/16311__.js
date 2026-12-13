// _runtime/metro/16311__.js
import _mod16272 from "16272__.js";
import _mod16274 from "16274__.js";
import _mod16290 from "16290__.js";
import _mod16312 from "16312__.js";
import _mod16313 from "16313__.js";

let closure_2 = _mod16274([].push);

export default (arg0, arg1) => {
  const tmp = _mod16272(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16290;
    let tmp14Result = tmp14(_mod16312, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16290(tmp, key10010);
    }
    if (!tmp2) {
      continue;
    } else {
      let tmp4 = closure_2(items, key10010);
      continue;
    }
    continue;
  }
  for (let num = 0; arg1.length > num; num = num + 1) {
    let tmp7 = arg1[num];
    if (_mod16290(tmp, tmp7)) {
      let tmp5Result = _mod16313;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
