// _runtime/metro/16768__.js
import _mod16729 from "16729__.js";
import _mod16731 from "16731__.js";
import _mod16747 from "16747__.js";
import _mod16769 from "16769__.js";
import _mod16770 from "16770__.js";

let closure_2 = _mod16731([].push);

export default (arg0, arg1) => {
  const tmp = _mod16729(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16747;
    let tmp14Result = tmp14(_mod16769, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16747(tmp, key10010);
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
    if (_mod16747(tmp, tmp7)) {
      let tmp5Result = _mod16770;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
