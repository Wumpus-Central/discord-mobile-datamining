// === Module 18444: eachWeekendOfInterval ===

// Module 18444 (eachWeekendOfInterval)
import eachDayOfInterval_mod from "eachDayOfInterval" /* 18436 */;
import module_18381_mod from "module_18381" /* 18381 */;
import module_18380_mod from "module_18380" /* 18380 */;
import requiredArgs_mod from "requiredArgs" /* 18377 */;

let eachDayOfInterval = eachDayOfInterval_mod;
if (!eachDayOfInterval) {
  const obj = { default: eachDayOfInterval };
  let tmp3 = obj;
} else {
  tmp3 = eachDayOfInterval;
}
eachDayOfInterval = tmp3;
let module_18381 = module_18381_mod;
if (!module_18381) {
  const obj2 = { default: module_18381 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18381;
}
module_18381 = tmp5;
let module_18380 = module_18380_mod;
if (!module_18380) {
  const obj3 = { default: module_18380 };
  let tmp7 = obj3;
} else {
  tmp7 = module_18380;
}
module_18380 = tmp7;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj4 = { default: requiredArgs };
  let tmp9 = obj4;
} else {
  tmp9 = requiredArgs;
}
requiredArgs = tmp9;

export default function eachWeekendOfInterval(arg0) {
  let tmp5;
  requiredArgs.default(1, arguments);
  const defaultResult1 = eachDayOfInterval.default(arg0);
  items = [];
  let num = 0;
  if (0 < defaultResult1.length) {
    do {
      let sum = num + 1;
      let tmp3 = defaultResult1[num];
      tmp5 = sum;
      if (module_18380.default(tmp3)) {
        let arr = items.push(tmp3);
        let sum1 = sum;
        if (module_18381.default(tmp3)) {
          sum1 = sum + 5;
        }
        tmp5 = sum1;
      }
      num = tmp5;
    } while (tmp5 < defaultResult1.length);
  }
  return items;
};
export default exports.default;