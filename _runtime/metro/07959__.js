// _runtime/metro/07959__.js
import baseFlatten from "../05507_baseFlatten.js";
import baseRest from "../07960_baseRest.js";
import _mod7961 from "07961__.js";
import baseOrderBy from "../07962_baseOrderBy.js";

export default baseRest((arg0, arg1) => {
  if (null == arg0) {
    return [];
  } else {
    if (arg1.length > 1) {
      if (_mod7961(arg0, arg1[0], arg1[1])) {
        items = [];
      }
      return baseOrderBy(arg0, baseFlatten(items, 1), []);
    }
    let tmp3 = length > 2;
    if (tmp3) {
      tmp3 = _mod7961(arg1[0], arg1[1], arg1[2]);
    }
    items = arg1;
    if (tmp3) {
      const items1 = [arg1[0]];
      items = items1;
    }
  }
});
