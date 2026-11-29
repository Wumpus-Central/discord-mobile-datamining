// === Module 15784: ? ===

// Module 15784
import _mod15745 from "module_15745" /* 15745 */;
import _mod15747 from "module_15747" /* 15747 */;
import _mod15763 from "module_15763" /* 15763 */;
import _mod15785 from "module_15785" /* 15785 */;
import _mod15786 from "module_15786" /* 15786 */;

let closure_2 = _mod15747([].push);

export default (arg0, arg1) => {
  const tmp = _mod15745(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod15763;
    let tmp14Result = tmp14(_mod15785, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod15763(tmp, key10010);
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
    if (_mod15763(tmp, tmp7)) {
      let tmp5Result = _mod15786;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};