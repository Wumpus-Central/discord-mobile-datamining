// _runtime/metro/16222__.js
import _mod16183 from "16183__.js";
import _mod16185 from "16185__.js";
import _mod16201 from "16201__.js";
import _mod16223 from "16223__.js";
import _mod16224 from "16224__.js";

let closure_2 = _mod16185([].push);

export default (arg0, arg1) => {
  const tmp = _mod16183(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16201;
    let tmp14Result = tmp14(_mod16223, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16201(tmp, key10010);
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
    if (_mod16201(tmp, tmp7)) {
      let tmp5Result = _mod16224;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
