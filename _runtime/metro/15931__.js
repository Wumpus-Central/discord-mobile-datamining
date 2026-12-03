// _runtime/metro/15931__.js
import _mod15892 from "15892__.js";
import _mod15894 from "15894__.js";
import _mod15910 from "15910__.js";
import _mod15932 from "15932__.js";
import _mod15933 from "15933__.js";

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
