// === Module 16182: ? ===

// Module 16182
import _mod16143 from "module_16143" /* 16143 */;
import _mod16145 from "module_16145" /* 16145 */;
import _mod16161 from "module_16161" /* 16161 */;
import _mod16183 from "module_16183" /* 16183 */;
import _mod16184 from "module_16184" /* 16184 */;

let closure_2 = _mod16145([].push);

export default (arg0, arg1) => {
  const tmp = _mod16143(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16161;
    let tmp14Result = tmp14(_mod16183, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16161(tmp, key10010);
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
    if (_mod16161(tmp, tmp7)) {
      let tmp5Result = _mod16184;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};