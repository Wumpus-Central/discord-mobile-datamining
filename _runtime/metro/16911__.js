// _runtime/metro/16911__.js
import _mod16872 from "16872__.js";
import _mod16874 from "16874__.js";
import _mod16890 from "16890__.js";
import _mod16912 from "16912__.js";
import _mod16913 from "16913__.js";

let closure_2 = _mod16874([].push);

export default (arg0, arg1) => {
  const tmp = _mod16872(arg0);
  items = [];
  for (const key10010 in tmp) {
    let tmp14 = _mod16890;
    let tmp14Result = tmp14(_mod16912, key10010);
    let tmp2 = !tmp14Result;
    if (!tmp14Result) {
      tmp2 = _mod16890(tmp, key10010);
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
    if (_mod16890(tmp, tmp7)) {
      let tmp5Result = _mod16913;
      if (!~tmp5Result.indexOf(items, tmp7)) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
