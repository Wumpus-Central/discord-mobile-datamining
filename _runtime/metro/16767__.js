// === Module 16767: ? ===

// Module 16767
import _mod16728 from "module_16728" /* 16728 */;
import _mod16730 from "module_16730" /* 16730 */;
import _mod16746 from "module_16746" /* 16746 */;
import _mod16768 from "module_16768" /* 16768 */;
import _mod16769 from "module_16769" /* 16769 */;

let closure_2 = _mod16730([].push);

export default (arg0, arg1) => {
  const tmp = _mod16728(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16746;
    let tmp14Result = tmp14(_mod16768, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16746(tmp, key10010);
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
    if (_mod16746(tmp, tmp7)) {
      let tmp5Result = _mod16769;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};