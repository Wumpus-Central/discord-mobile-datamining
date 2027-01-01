// _runtime/metro/16925__.js
import _mod16886 from "16886__.js";
import _mod16888 from "16888__.js";
import _mod16904 from "16904__.js";
import _mod16926 from "16926__.js";
import _mod16927 from "16927__.js";

let closure_2 = _mod16888([].push);

export default (arg0, arg1) => {
  const tmp = _mod16886(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16904;
    let tmp14Result = tmp14(_mod16926, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16904(tmp, key10010);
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
    if (_mod16904(tmp, tmp7)) {
      let tmp5Result = _mod16927;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
