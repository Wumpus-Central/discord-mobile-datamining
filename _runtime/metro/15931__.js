// === Module 15931: ? ===

// Module 15931
import _mod15892 from "module_15892" /* 15892 */;
import _mod15894 from "module_15894" /* 15894 */;
import _mod15910 from "module_15910" /* 15910 */;
import _mod15932 from "module_15932" /* 15932 */;
import _mod15933 from "module_15933" /* 15933 */;

let closure_2 = _mod15894([].push);

export default (arg0, arg1) => {
  const tmp = _mod15892(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod15910;
    let tmp14Result = tmp14(_mod15932, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod15910(tmp, key10010);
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
    if (_mod15910(tmp, tmp7)) {
      let tmp5Result = _mod15933;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};