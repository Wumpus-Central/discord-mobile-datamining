// _runtime/metro/16405__.js
import _mod16366 from "16366__.js";
import _mod16368 from "16368__.js";
import _mod16384 from "16384__.js";
import _mod16406 from "16406__.js";
import _mod16407 from "16407__.js";

let closure_2 = _mod16368([].push);

export default (arg0, arg1) => {
  const tmp = _mod16366(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16384;
    let tmp14Result = tmp14(_mod16406, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16384(tmp, key10010);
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
    if (_mod16384(tmp, tmp7)) {
      let tmp5Result = _mod16407;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
