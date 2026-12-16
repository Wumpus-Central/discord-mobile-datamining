// _runtime/metro/16403__.js
import _mod16364 from "16364__.js";
import _mod16366 from "16366__.js";
import _mod16382 from "16382__.js";
import _mod16404 from "16404__.js";
import _mod16405 from "16405__.js";

let closure_2 = _mod16366([].push);

export default (arg0, arg1) => {
  const tmp = _mod16364(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16382;
    let tmp14Result = tmp14(_mod16404, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16382(tmp, key10010);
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
    if (_mod16382(tmp, tmp7)) {
      let tmp5Result = _mod16405;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
