// === Module 16222: ? ===

// Module 16222
import _mod16183 from "module_16183" /* 16183 */;
import _mod16185 from "module_16185" /* 16185 */;
import _mod16201 from "module_16201" /* 16201 */;
import _mod16223 from "module_16223" /* 16223 */;
import _mod16224 from "module_16224" /* 16224 */;

let closure_2 = _mod16185([].push);

export default (arg0, arg1) => {
  const tmp = _mod16183(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16201;
    let tmp14Result = tmp14(_mod16223, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16201(tmp, key10010);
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
    if (_mod16201(tmp, tmp7)) {
      let tmp5Result = _mod16224;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};