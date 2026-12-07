// === Module 7930: ? ===

// Module 7930
import baseFlatten from "baseFlatten" /* 5475 */;
import baseRest from "baseRest" /* 7931 */;
import _mod7932 from "module_7932" /* 7932 */;
import baseOrderBy from "baseOrderBy" /* 7933 */;


export default baseRest((arg0, arg1) => {
  if (null == arg0) {
    return [];
  } else {
    if (arg1.length > 1) {
      if (_mod7932(arg0, arg1[0], arg1[1])) {
        items = [];
      }
      return baseOrderBy(arg0, baseFlatten(items, 1), []);
    }
    let tmp3 = length > 2;
    if (tmp3) {
      tmp3 = _mod7932(arg1[0], arg1[1], arg1[2]);
    }
    items = arg1;
    if (tmp3) {
      const items1 = [arg1[0]];
      items = items1;
    }
  }
});