// === Module 21068: words ===

// Module 21068 (words)
import _mod625 from "module_625" /* 625 */;
import _mod21069 from "module_21069" /* 21069 */;
import combined from "combined" /* 21070 */;
import asciiWords from "asciiWords" /* 21071 */;


export default function words(arg0, arg1, arg2) {
  let tmpResult = dependencyMap;
  const str = _mod625(arg0);
  let tmp3;
  if (!arg2) {
    tmp3 = arg1;
  }
  if (undefined === tmp3) {
    if (_mod21069(str)) {
      tmpResult = combined;
      let tmpResultResult = tmpResult(str);
    } else {
      tmpResultResult = asciiWords(str);
    }
  } else {
    return str.match(tmp3) || [];
  }
};