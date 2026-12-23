// === Module 8166: ? ===

// Module 8166
import baseFlatten from "baseFlatten" /* 5677 */;
import baseRest from "baseRest" /* 8167 */;
import _mod8168 from "module_8168" /* 8168 */;
import baseOrderBy from "baseOrderBy" /* 8169 */;


export default baseRest((arg0, arg1) => {
  if (null == arg0) {
    return [];
  } else {
    if (arg1.length > 1) {
      if (_mod8168(arg0, arg1[0], arg1[1])) {
        items = [];
      }
      return baseOrderBy(arg0, baseFlatten(items, 1), []);
    }
    let tmp3 = length > 2;
    if (tmp3) {
      tmp3 = _mod8168(arg1[0], arg1[1], arg1[2]);
    }
    items = arg1;
    if (tmp3) {
      const items1 = [arg1[0]];
      items = items1;
    }
  }
});