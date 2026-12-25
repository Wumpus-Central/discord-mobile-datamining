// === Module 21213: words ===

// Module 21213 (words)
import _mod625 from "module_625" /* 625 */;
import _mod21214 from "module_21214" /* 21214 */;
import combined from "combined" /* 21215 */;
import asciiWords from "asciiWords" /* 21216 */;


export default function words(arg0, arg1, arg2) {
  let tmpResult = dependencyMap;
  const str = _mod625(arg0);
  let tmp3;
  if (!arg2) {
    tmp3 = arg1;
  }
  if (undefined === tmp3) {
    if (_mod21214(str)) {
      tmpResult = combined;
      let tmpResultResult = tmpResult(str);
    } else {
      tmpResultResult = asciiWords(str);
    }
  } else {
    return str.match(tmp3) || [];
  }
};