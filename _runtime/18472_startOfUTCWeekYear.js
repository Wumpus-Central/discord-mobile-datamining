// === Module 18472: startOfUTCWeekYear ===

// Module 18472 (startOfUTCWeekYear)
import _mod18389 from "module_18389" /* 18389 */;
import module_18473_mod from "module_18473" /* 18473 */;
import requiredArgs_mod from "requiredArgs" /* 18377 */;
import startOfUTCWeek_mod from "startOfUTCWeek" /* 18471 */;
import module_18375_mod from "module_18375" /* 18375 */;

let module_18473 = module_18473_mod;
if (!module_18473) {
  const obj = { default: module_18473 };
  let tmp3 = obj;
} else {
  tmp3 = module_18473;
}
module_18473 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;
let startOfUTCWeek = startOfUTCWeek_mod;
if (!startOfUTCWeek) {
  const obj3 = { default: startOfUTCWeek };
  let tmp7 = obj3;
} else {
  tmp7 = startOfUTCWeek;
}
startOfUTCWeek = tmp7;
let module_18375 = module_18375_mod;
if (!module_18375) {
  const obj4 = { default: module_18375 };
  let tmp9 = obj4;
} else {
  tmp9 = module_18375;
}
module_18375 = tmp9;

export default function startOfUTCWeekYear(arg0, firstWeekContainsDate) {
  requiredArgs.default(1, arguments);
  const defaultOptions = _mod18389.getDefaultOptions();
  let prop;
  if (null != firstWeekContainsDate) {
    prop = firstWeekContainsDate.firstWeekContainsDate;
  }
  if (null === prop) {
    let prop1;
    if (null != firstWeekContainsDate) {
      const locale = firstWeekContainsDate.locale;
      if (null !== locale) {
        if (undefined !== locale) {
          const options = locale.options;
          if (null !== options) {
            if (undefined !== options) {
              prop1 = options.firstWeekContainsDate;
            }
          }
        }
      }
    }
    prop = prop1;
  }
  if (null === prop) {
    prop = defaultOptions.firstWeekContainsDate;
  }
  if (null === prop) {
    const locale2 = defaultOptions.locale;
    let prop2;
    if (null !== locale2) {
      if (undefined !== locale2) {
        const options2 = locale2.options;
        if (null !== options2) {
          if (undefined !== options2) {
            prop2 = options2.firstWeekContainsDate;
          }
        }
      }
    }
    prop = prop2;
  }
  let num = 1;
  if (null !== prop) {
    num = 1;
    if (undefined !== prop) {
      num = prop;
    }
  }
  const defaultResult1 = module_18375.default(num);
  const date = new Date(0);
  date.setUTCFullYear(module_18473.default(arg0, firstWeekContainsDate), 0, defaultResult1);
  date.setUTCHours(0, 0, 0, 0);
  return startOfUTCWeek.default(date, firstWeekContainsDate);
};
export default exports.default;