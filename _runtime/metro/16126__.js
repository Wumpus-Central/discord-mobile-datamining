// _runtime/metro/16126__.js
import _mod16087 from "16087__.js";
import _mod16089 from "16089__.js";
import _mod16105 from "16105__.js";
import _mod16127 from "16127__.js";
import _mod16128 from "16128__.js";

let closure_2 = _mod16089([].push);

export default (arg0, arg1) => {
  const tmp = _mod16087(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16105;
    let tmp14Result = tmp14(_mod16127, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16105(tmp, key10010);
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
    if (_mod16105(tmp, tmp7)) {
      let tmp5Result = _mod16128;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
