// === Module 16624: ? ===

// Module 16624
import _mod16585 from "module_16585" /* 16585 */;
import _mod16587 from "module_16587" /* 16587 */;
import _mod16603 from "module_16603" /* 16603 */;
import _mod16625 from "module_16625" /* 16625 */;
import _mod16626 from "module_16626" /* 16626 */;

let closure_2 = _mod16587([].push);

export default (arg0, arg1) => {
  const tmp = _mod16585(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16603;
    let tmp14Result = tmp14(_mod16625, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16603(tmp, key10010);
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
    if (_mod16603(tmp, tmp7)) {
      let tmp5Result = _mod16626;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};