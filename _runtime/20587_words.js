// === Module 20587: words ===

// Module 20587 (words)
import _mod625 from "module_625" /* 625 */;
import _mod20588 from "module_20588" /* 20588 */;
import combined from "combined" /* 20589 */;
import asciiWords from "asciiWords" /* 20590 */;


export default function words(arg0, arg1, arg2) {
  let tmpResult = dependencyMap;
  const str = _mod625(arg0);
  let tmp3;
  if (!arg2) {
    tmp3 = arg1;
  }
  if (undefined === tmp3) {
    if (_mod20588(str)) {
      tmpResult = combined;
      let tmpResultResult = tmpResult(str);
    } else {
      tmpResultResult = asciiWords(str);
    }
  } else {
    return str.match(tmp3) || [];
  }
};