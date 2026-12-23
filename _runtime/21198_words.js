// === Module 21198: words ===

// Module 21198 (words)
import _mod625 from "module_625" /* 625 */;
import _mod21199 from "module_21199" /* 21199 */;
import combined from "combined" /* 21200 */;
import asciiWords from "asciiWords" /* 21201 */;


export default function words(arg0, arg1, arg2) {
  let tmpResult = dependencyMap;
  const str = _mod625(arg0);
  let tmp3;
  if (!arg2) {
    tmp3 = arg1;
  }
  if (undefined === tmp3) {
    if (_mod21199(str)) {
      tmpResult = combined;
      let tmpResultResult = tmpResult(str);
    } else {
      tmpResultResult = asciiWords(str);
    }
  } else {
    return str.match(tmp3) || [];
  }
};