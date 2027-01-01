// === Module 16925: ? ===

// Module 16925
import _mod16886 from "module_16886" /* 16886 */;
import _mod16888 from "module_16888" /* 16888 */;
import _mod16904 from "module_16904" /* 16904 */;
import _mod16926 from "module_16926" /* 16926 */;
import _mod16927 from "module_16927" /* 16927 */;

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