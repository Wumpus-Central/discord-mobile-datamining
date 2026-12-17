// _runtime/metro/16444__.js
import _mod16405 from "16405__.js";
import _mod16407 from "16407__.js";
import _mod16423 from "16423__.js";
import _mod16445 from "16445__.js";
import _mod16446 from "16446__.js";

let closure_2 = _mod16407([].push);

export default (arg0, arg1) => {
  const tmp = _mod16405(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16423;
    let tmp14Result = tmp14(_mod16445, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16423(tmp, key10010);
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
    if (_mod16423(tmp, tmp7)) {
      let tmp5Result = _mod16446;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
