// === Module 20585: words ===

// Module 20585 (words)
import _mod625 from "module_625" /* 625 */;
import _mod20586 from "module_20586" /* 20586 */;
import combined from "combined" /* 20587 */;
import asciiWords from "asciiWords" /* 20588 */;


export default function words(arg0, arg1, arg2) {
  let tmpResult = dependencyMap;
  const str = _mod625(arg0);
  let tmp3;
  if (!arg2) {
    tmp3 = arg1;
  }
  if (undefined === tmp3) {
    if (_mod20586(str)) {
      tmpResult = combined;
      let tmpResultResult = tmpResult(str);
    } else {
      tmpResultResult = asciiWords(str);
    }
  } else {
    return str.match(tmp3) || [];
  }
};