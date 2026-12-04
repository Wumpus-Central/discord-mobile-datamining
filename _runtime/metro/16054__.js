// === Module 16054: ? ===

// Module 16054
import _mod16015 from "module_16015" /* 16015 */;
import _mod16017 from "module_16017" /* 16017 */;
import _mod16033 from "module_16033" /* 16033 */;
import _mod16055 from "module_16055" /* 16055 */;
import _mod16056 from "module_16056" /* 16056 */;

let closure_2 = _mod16017([].push);

export default (arg0, arg1) => {
  const tmp = _mod16015(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16033;
    let tmp14Result = tmp14(_mod16055, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16033(tmp, key10010);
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
    if (_mod16033(tmp, tmp7)) {
      let tmp5Result = _mod16056;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};