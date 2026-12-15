// === Module 16390: ? ===

// Module 16390
import _mod16351 from "module_16351" /* 16351 */;
import _mod16353 from "module_16353" /* 16353 */;
import _mod16369 from "module_16369" /* 16369 */;
import _mod16391 from "module_16391" /* 16391 */;
import _mod16392 from "module_16392" /* 16392 */;

let closure_2 = _mod16353([].push);

export default (arg0, arg1) => {
  const tmp = _mod16351(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16369;
    let tmp14Result = tmp14(_mod16391, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16369(tmp, key10010);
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
    if (_mod16369(tmp, tmp7)) {
      let tmp5Result = _mod16392;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};