// === Module 16755: ? ===

// Module 16755
import _mod16716 from "module_16716" /* 16716 */;
import _mod16718 from "module_16718" /* 16718 */;
import _mod16734 from "module_16734" /* 16734 */;
import _mod16756 from "module_16756" /* 16756 */;
import _mod16757 from "module_16757" /* 16757 */;

let closure_2 = _mod16718([].push);

export default (arg0, arg1) => {
  const tmp = _mod16716(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16734;
    let tmp14Result = tmp14(_mod16756, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16734(tmp, key10010);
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
    if (_mod16734(tmp, tmp7)) {
      let tmp5Result = _mod16757;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};