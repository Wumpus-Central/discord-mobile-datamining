// _runtime/metro/15986__.js
import _mod15947 from "15947__.js";
import _mod15949 from "15949__.js";
import _mod15965 from "15965__.js";
import _mod15987 from "15987__.js";
import _mod15988 from "15988__.js";

let closure_2 = _mod15949([].push);

export default (arg0, arg1) => {
  const tmp = _mod15947(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod15965;
    let tmp14Result = tmp14(_mod15987, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod15965(tmp, key10010);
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
    if (_mod15965(tmp, tmp7)) {
      let tmp5Result = _mod15988;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
