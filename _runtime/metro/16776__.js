// _runtime/metro/16776__.js
import _mod16737 from "16737__.js";
import _mod16739 from "16739__.js";
import _mod16755 from "16755__.js";
import _mod16777 from "16777__.js";
import _mod16778 from "16778__.js";

let closure_2 = _mod16739([].push);

export default (arg0, arg1) => {
  const tmp = _mod16737(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16755;
    let tmp14Result = tmp14(_mod16777, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16755(tmp, key10010);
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
    if (_mod16755(tmp, tmp7)) {
      let tmp5Result = _mod16778;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
