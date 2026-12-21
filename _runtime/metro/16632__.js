// _runtime/metro/16632__.js
import _mod16593 from "16593__.js";
import _mod16595 from "16595__.js";
import _mod16611 from "16611__.js";
import _mod16633 from "16633__.js";
import _mod16634 from "16634__.js";

let closure_2 = _mod16595([].push);

export default (arg0, arg1) => {
  const tmp = _mod16593(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16611;
    let tmp14Result = tmp14(_mod16633, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16611(tmp, key10010);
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
    if (_mod16611(tmp, tmp7)) {
      let tmp5Result = _mod16634;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
