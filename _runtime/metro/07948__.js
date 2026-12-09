// _runtime/metro/07948__.js
import baseFlatten from "../05492_baseFlatten.js";
import baseRest from "../07949_baseRest.js";
import _mod7950 from "07950__.js";
import baseOrderBy from "../07951_baseOrderBy.js";

export default baseRest((arg0, arg1) => {
  if (null == arg0) {
    return [];
  } else {
    if (arg1.length > 1) {
      if (_mod7950(arg0, arg1[0], arg1[1])) {
        items = [];
      }
      return baseOrderBy(arg0, baseFlatten(items, 1), []);
    }
    let tmp3 = length > 2;
    if (tmp3) {
      tmp3 = _mod7950(arg1[0], arg1[1], arg1[2]);
    }
    items = arg1;
    if (tmp3) {
      const items1 = [arg1[0]];
      items = items1;
    }
  }
});
