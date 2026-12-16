// === Module 21020: ? ===

// Module 21020
import _mod625 from "module_625" /* 625 */;
import _mod21021 from "module_21021" /* 21021 */;
import stringToArray from "stringToArray" /* 21022 */;
import castSlice from "castSlice" /* 21025 */;


export default function createCaseFirst(arg0) {
  closure_0 = arg0;
  return (arg0) => {
    const str = _mod625(arg0);
    let tmp3;
    if (_mod21021(str)) {
      tmp3 = stringToArray(str);
    }
    if (tmp3) {
      let first = tmp3[0];
    } else {
      first = str.charAt(0);
    }
    if (tmp3) {
      let joined = castSlice(tmp3, 1).join("");
      const obj = castSlice(tmp3, 1);
    } else {
      joined = str.slice(1);
    }
    return first[closure_0]() + joined;
  };
};