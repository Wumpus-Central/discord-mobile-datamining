// === Module 20836: words ===

// Module 20836 (words)
import _mod625 from "module_625" /* 625 */;
import _mod20837 from "module_20837" /* 20837 */;
import combined from "combined" /* 20838 */;
import asciiWords from "asciiWords" /* 20839 */;


export default function words(arg0, arg1, arg2) {
  let tmpResult = dependencyMap;
  const str = _mod625(arg0);
  let tmp3;
  if (!arg2) {
    tmp3 = arg1;
  }
  if (undefined === tmp3) {
    if (_mod20837(str)) {
      tmpResult = combined;
      let tmpResultResult = tmpResult(str);
    } else {
      tmpResultResult = asciiWords(str);
    }
  } else {
    return str.match(tmp3) || [];
  }
};