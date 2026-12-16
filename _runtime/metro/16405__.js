// === Module 16405: ? ===

// Module 16405
import _mod16366 from "module_16366" /* 16366 */;
import _mod16368 from "module_16368" /* 16368 */;
import _mod16384 from "module_16384" /* 16384 */;
import _mod16406 from "module_16406" /* 16406 */;
import _mod16407 from "module_16407" /* 16407 */;

let closure_2 = _mod16368([].push);

export default (arg0, arg1) => {
  const tmp = _mod16366(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16384;
    let tmp14Result = tmp14(_mod16406, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16384(tmp, key10010);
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
    if (_mod16384(tmp, tmp7)) {
      let tmp5Result = _mod16407;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};