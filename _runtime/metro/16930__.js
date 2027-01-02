// === Module 16930: ? ===

// Module 16930
import _mod16891 from "module_16891" /* 16891 */;
import _mod16893 from "module_16893" /* 16893 */;
import _mod16909 from "module_16909" /* 16909 */;
import _mod16931 from "module_16931" /* 16931 */;
import _mod16932 from "module_16932" /* 16932 */;

let closure_2 = _mod16893([].push);

export default (arg0, arg1) => {
  const tmp = _mod16891(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16909;
    let tmp14Result = tmp14(_mod16931, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16909(tmp, key10010);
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
    if (_mod16909(tmp, tmp7)) {
      let tmp5Result = _mod16932;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};