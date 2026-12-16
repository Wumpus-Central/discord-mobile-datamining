// === Module 16403: ? ===

// Module 16403
import _mod16364 from "module_16364" /* 16364 */;
import _mod16366 from "module_16366" /* 16366 */;
import _mod16382 from "module_16382" /* 16382 */;
import _mod16404 from "module_16404" /* 16404 */;
import _mod16405 from "module_16405" /* 16405 */;

let closure_2 = _mod16366([].push);

export default (arg0, arg1) => {
  const tmp = _mod16364(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16382;
    let tmp14Result = tmp14(_mod16404, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16382(tmp, key10010);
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
    if (_mod16382(tmp, tmp7)) {
      let tmp5Result = _mod16405;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};