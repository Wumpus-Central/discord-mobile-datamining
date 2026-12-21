// === Module 21074: words ===

// Module 21074 (words)
import _mod625 from "module_625" /* 625 */;
import _mod21075 from "module_21075" /* 21075 */;
import combined from "combined" /* 21076 */;
import asciiWords from "asciiWords" /* 21077 */;


export default function words(arg0, arg1, arg2) {
  let tmpResult = dependencyMap;
  const str = _mod625(arg0);
  let tmp3;
  if (!arg2) {
    tmp3 = arg1;
  }
  if (undefined === tmp3) {
    if (_mod21075(str)) {
      tmpResult = combined;
      let tmpResultResult = tmpResult(str);
    } else {
      tmpResultResult = asciiWords(str);
    }
  } else {
    return str.match(tmp3) || [];
  }
};