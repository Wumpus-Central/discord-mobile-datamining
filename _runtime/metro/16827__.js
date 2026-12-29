// _runtime/metro/16827__.js
import _mod16788 from "16788__.js";
import _mod16790 from "16790__.js";
import _mod16806 from "16806__.js";
import _mod16828 from "16828__.js";
import _mod16829 from "16829__.js";

let closure_2 = _mod16790([].push);

export default (arg0, arg1) => {
  const tmp = _mod16788(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16806;
    let tmp14Result = tmp14(_mod16828, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16806(tmp, key10010);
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
    if (_mod16806(tmp, tmp7)) {
      let tmp5Result = _mod16829;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
