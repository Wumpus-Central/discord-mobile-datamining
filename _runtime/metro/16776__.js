// === Module 16776: ? ===

// Module 16776
import _mod16737 from "module_16737" /* 16737 */;
import _mod16739 from "module_16739" /* 16739 */;
import _mod16755 from "module_16755" /* 16755 */;
import _mod16777 from "module_16777" /* 16777 */;
import _mod16778 from "module_16778" /* 16778 */;

let closure_2 = _mod16739([].push);

export default (arg0, arg1) => {
  const tmp = _mod16737(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16755;
    let tmp14Result = tmp14(_mod16777, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16755(tmp, key10010);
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
    if (_mod16755(tmp, tmp7)) {
      let tmp5Result = _mod16778;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};