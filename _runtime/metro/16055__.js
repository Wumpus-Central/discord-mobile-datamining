// _runtime/metro/16055__.js
import _mod16016 from "16016__.js";
import _mod16018 from "16018__.js";
import _mod16034 from "16034__.js";
import _mod16056 from "16056__.js";
import _mod16057 from "16057__.js";

let closure_2 = _mod16018([].push);

export default (arg0, arg1) => {
  const tmp = _mod16016(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16034;
    let tmp14Result = tmp14(_mod16056, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16034(tmp, key10010);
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
    if (_mod16034(tmp, tmp7)) {
      let tmp5Result = _mod16057;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
