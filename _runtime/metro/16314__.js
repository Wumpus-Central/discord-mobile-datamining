// _runtime/metro/16314__.js
import _mod16275 from "16275__.js";
import _mod16277 from "16277__.js";
import _mod16293 from "16293__.js";
import _mod16315 from "16315__.js";
import _mod16316 from "16316__.js";

let closure_2 = _mod16277([].push);

export default (arg0, arg1) => {
  const tmp = _mod16275(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16293;
    let tmp14Result = tmp14(_mod16315, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16293(tmp, key10010);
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
    if (_mod16293(tmp, tmp7)) {
      let tmp5Result = _mod16316;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
