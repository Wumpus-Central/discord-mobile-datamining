// === Module 20984: words ===

// Module 20984 (words)
import _mod625 from "module_625" /* 625 */;
import _mod20985 from "module_20985" /* 20985 */;
import combined from "combined" /* 20986 */;
import asciiWords from "asciiWords" /* 20987 */;


export default function words(arg0, arg1, arg2) {
  let tmpResult = dependencyMap;
  const str = _mod625(arg0);
  let tmp3;
  if (!arg2) {
    tmp3 = arg1;
  }
  if (undefined === tmp3) {
    if (_mod20985(str)) {
      tmpResult = combined;
      let tmpResultResult = tmpResult(str);
    } else {
      tmpResultResult = asciiWords(str);
    }
  } else {
    return str.match(tmp3) || [];
  }
};