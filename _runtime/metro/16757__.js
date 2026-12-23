// === Module 16757: ? ===

// Module 16757
import _mod16718 from "module_16718" /* 16718 */;
import _mod16720 from "module_16720" /* 16720 */;
import _mod16736 from "module_16736" /* 16736 */;
import _mod16758 from "module_16758" /* 16758 */;
import _mod16759 from "module_16759" /* 16759 */;

let closure_2 = _mod16720([].push);

export default (arg0, arg1) => {
  const tmp = _mod16718(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16736;
    let tmp14Result = tmp14(_mod16758, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16736(tmp, key10010);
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
    if (_mod16736(tmp, tmp7)) {
      let tmp5Result = _mod16759;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};