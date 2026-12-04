// === Module 18442: eachWeekendOfInterval ===

// Module 18442 (eachWeekendOfInterval)
import eachDayOfInterval_mod from "eachDayOfInterval" /* 18434 */;
import module_18379_mod from "module_18379" /* 18379 */;
import module_18378_mod from "module_18378" /* 18378 */;
import requiredArgs_mod from "requiredArgs" /* 18375 */;

let eachDayOfInterval = eachDayOfInterval_mod;
if (!eachDayOfInterval) {
  const obj = { default: eachDayOfInterval };
  let tmp3 = obj;
} else {
  tmp3 = eachDayOfInterval;
}
eachDayOfInterval = tmp3;
let module_18379 = module_18379_mod;
if (!module_18379) {
  const obj2 = { default: module_18379 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18379;
}
module_18379 = tmp5;
let module_18378 = module_18378_mod;
if (!module_18378) {
  const obj3 = { default: module_18378 };
  let tmp7 = obj3;
} else {
  tmp7 = module_18378;
}
module_18378 = tmp7;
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
      if (module_18378.default(tmp3)) {
        let arr = items.push(tmp3);
        let sum1 = sum;
        if (module_18379.default(tmp3)) {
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