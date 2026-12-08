// _runtime/metro/16195__.js
import _mod16156 from "16156__.js";
import _mod16158 from "16158__.js";
import _mod16174 from "16174__.js";
import _mod16196 from "16196__.js";
import _mod16197 from "16197__.js";

let closure_2 = _mod16158([].push);

export default (arg0, arg1) => {
  const tmp = _mod16156(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16174;
    let tmp14Result = tmp14(_mod16196, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16174(tmp, key10010);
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
    if (_mod16174(tmp, tmp7)) {
      let tmp5Result = _mod16197;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
