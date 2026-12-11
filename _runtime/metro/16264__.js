// === Module 16264: ? ===

// Module 16264
import _mod16225 from "module_16225" /* 16225 */;
import _mod16227 from "module_16227" /* 16227 */;
import _mod16243 from "module_16243" /* 16243 */;
import _mod16265 from "module_16265" /* 16265 */;
import _mod16266 from "module_16266" /* 16266 */;

let closure_2 = _mod16227([].push);

export default (arg0, arg1) => {
  const tmp = _mod16225(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16243;
    let tmp14Result = tmp14(_mod16265, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16243(tmp, key10010);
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
    if (_mod16243(tmp, tmp7)) {
      let tmp5Result = _mod16266;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};