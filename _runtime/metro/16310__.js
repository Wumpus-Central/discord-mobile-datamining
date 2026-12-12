// _runtime/metro/16310__.js
import _mod16271 from "16271__.js";
import _mod16273 from "16273__.js";
import _mod16289 from "16289__.js";
import _mod16311 from "16311__.js";
import _mod16312 from "16312__.js";

let closure_2 = _mod16273([].push);

export default (arg0, arg1) => {
  const tmp = _mod16271(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16289;
    let tmp14Result = tmp14(_mod16311, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16289(tmp, key10010);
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
    if (_mod16289(tmp, tmp7)) {
      let tmp5Result = _mod16312;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
