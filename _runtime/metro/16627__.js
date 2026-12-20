// _runtime/metro/16627__.js
import _mod16588 from "16588__.js";
import _mod16590 from "16590__.js";
import _mod16606 from "16606__.js";
import _mod16628 from "16628__.js";
import _mod16629 from "16629__.js";

let closure_2 = _mod16590([].push);

export default (arg0, arg1) => {
  const tmp = _mod16588(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16606;
    let tmp14Result = tmp14(_mod16628, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16606(tmp, key10010);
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
    if (_mod16606(tmp, tmp7)) {
      let tmp5Result = _mod16629;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
