// === Module 21066: words ===

// Module 21066 (words)
import _mod625 from "module_625" /* 625 */;
import _mod21067 from "module_21067" /* 21067 */;
import combined from "combined" /* 21068 */;
import asciiWords from "asciiWords" /* 21069 */;


export default function words(arg0, arg1, arg2) {
  let tmpResult = dependencyMap;
  const str = _mod625(arg0);
  let tmp3;
  if (!arg2) {
    tmp3 = arg1;
  }
  if (undefined === tmp3) {
    if (_mod21067(str)) {
      tmpResult = combined;
      let tmpResultResult = tmpResult(str);
    } else {
      tmpResultResult = asciiWords(str);
    }
  } else {
    return str.match(tmp3) || [];
  }
};