// === Module 20650: words ===

// Module 20650 (words)
import _mod625 from "module_625" /* 625 */;
import _mod20651 from "module_20651" /* 20651 */;
import combined from "combined" /* 20652 */;
import asciiWords from "asciiWords" /* 20653 */;


export default function words(arg0, arg1, arg2) {
  let tmpResult = dependencyMap;
  const str = _mod625(arg0);
  let tmp3;
  if (!arg2) {
    tmp3 = arg1;
  }
  if (undefined === tmp3) {
    if (_mod20651(str)) {
      tmpResult = combined;
      let tmpResultResult = tmpResult(str);
    } else {
      tmpResultResult = asciiWords(str);
    }
  } else {
    return str.match(tmp3) || [];
  }
};