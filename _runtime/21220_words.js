// === Module 21220: words ===

// Module 21220 (words)
import _mod625 from "module_625" /* 625 */;
import _mod21221 from "module_21221" /* 21221 */;
import combined from "combined" /* 21222 */;
import asciiWords from "asciiWords" /* 21223 */;


export default function words(arg0, arg1, arg2) {
  let tmpResult = dependencyMap;
  const str = _mod625(arg0);
  let tmp3;
  if (!arg2) {
    tmp3 = arg1;
  }
  if (undefined === tmp3) {
    if (_mod21221(str)) {
      tmpResult = combined;
      let tmpResultResult = tmpResult(str);
    } else {
      tmpResultResult = asciiWords(str);
    }
  } else {
    return str.match(tmp3) || [];
  }
};