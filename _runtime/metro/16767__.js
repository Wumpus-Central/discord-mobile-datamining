// _runtime/metro/16767__.js
import _mod16728 from "16728__.js";
import _mod16730 from "16730__.js";
import _mod16746 from "16746__.js";
import _mod16768 from "16768__.js";
import _mod16769 from "16769__.js";

let closure_2 = _mod16730([].push);

export default (arg0, arg1) => {
  const tmp = _mod16728(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16746;
    let tmp14Result = tmp14(_mod16768, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16746(tmp, key10010);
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
    if (_mod16746(tmp, tmp7)) {
      let tmp5Result = _mod16769;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
