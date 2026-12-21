// === Module 16632: ? ===

// Module 16632
import _mod16593 from "module_16593" /* 16593 */;
import _mod16595 from "module_16595" /* 16595 */;
import _mod16611 from "module_16611" /* 16611 */;
import _mod16633 from "module_16633" /* 16633 */;
import _mod16634 from "module_16634" /* 16634 */;

let closure_2 = _mod16595([].push);

export default (arg0, arg1) => {
  const tmp = _mod16593(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16611;
    let tmp14Result = tmp14(_mod16633, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16611(tmp, key10010);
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
    if (_mod16611(tmp, tmp7)) {
      let tmp5Result = _mod16634;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};