// _runtime/metro/16930__.js
import _mod16891 from "16891__.js";
import _mod16893 from "16893__.js";
import _mod16909 from "16909__.js";
import _mod16931 from "16931__.js";
import _mod16932 from "16932__.js";

let closure_2 = _mod16893([].push);

export default (arg0, arg1) => {
  const tmp = _mod16891(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16909;
    let tmp14Result = tmp14(_mod16931, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16909(tmp, key10010);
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
    if (_mod16909(tmp, tmp7)) {
      let tmp5Result = _mod16932;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
