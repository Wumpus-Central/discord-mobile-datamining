// _runtime/metro/16890__.js
import _mod16851 from "16851__.js";
import _mod16853 from "16853__.js";
import _mod16869 from "16869__.js";
import _mod16891 from "16891__.js";
import _mod16892 from "16892__.js";

let closure_2 = _mod16853([].push);

export default (arg0, arg1) => {
  const tmp = _mod16851(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16869;
    let tmp14Result = tmp14(_mod16891, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16869(tmp, key10010);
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
    if (_mod16869(tmp, tmp7)) {
      let tmp5Result = _mod16892;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
