// === Module 16314: ? ===

// Module 16314
import _mod16275 from "module_16275" /* 16275 */;
import _mod16277 from "module_16277" /* 16277 */;
import _mod16293 from "module_16293" /* 16293 */;
import _mod16315 from "module_16315" /* 16315 */;
import _mod16316 from "module_16316" /* 16316 */;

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