// === Module 15986: ? ===

// Module 15986
import _mod15947 from "module_15947" /* 15947 */;
import _mod15949 from "module_15949" /* 15949 */;
import _mod15965 from "module_15965" /* 15965 */;
import _mod15987 from "module_15987" /* 15987 */;
import _mod15988 from "module_15988" /* 15988 */;

let closure_2 = _mod15949([].push);

export default (arg0, arg1) => {
  const tmp = _mod15947(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod15965;
    let tmp14Result = tmp14(_mod15987, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod15965(tmp, key10010);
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
    if (_mod15965(tmp, tmp7)) {
      let tmp5Result = _mod15988;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};