// === Module 18468: intlFormatDistance ===

// Module 18468 (intlFormatDistance)
import daysInWeek from "daysInWeek" /* 18343 */;
import differenceInCalendarDays_mod from "differenceInCalendarDays" /* 18326 */;
import differenceInCalendarMonths_mod from "differenceInCalendarMonths" /* 18350 */;
import differenceInCalendarQuarters_mod from "differenceInCalendarQuarters" /* 18351 */;
import differenceInCalendarWeeks_mod from "differenceInCalendarWeeks" /* 18353 */;
import differenceInCalendarYears_mod from "differenceInCalendarYears" /* 18354 */;
import differenceInHours_mod from "differenceInHours" /* 18356 */;
import differenceInMinutes_mod from "differenceInMinutes" /* 18361 */;
import differenceInSeconds_mod from "differenceInSeconds" /* 18367 */;
import _typeof_mod from "module_18310" /* 18310 */;
import requiredArgs_mod from "requiredArgs" /* 18311 */;

let differenceInCalendarDays = differenceInCalendarDays_mod;
if (!differenceInCalendarDays) {
  const obj = { default: differenceInCalendarDays };
  let tmp3 = obj;
} else {
  tmp3 = differenceInCalendarDays;
}
differenceInCalendarDays = tmp3;
let differenceInCalendarMonths = differenceInCalendarMonths_mod;
if (!differenceInCalendarMonths) {
  const obj2 = { default: differenceInCalendarMonths };
  let tmp5 = obj2;
} else {
  tmp5 = differenceInCalendarMonths;
}
differenceInCalendarMonths = tmp5;
let differenceInCalendarQuarters = differenceInCalendarQuarters_mod;
if (!differenceInCalendarQuarters) {
  let obj3 = { default: differenceInCalendarQuarters };
  let tmp7 = obj3;
} else {
  tmp7 = differenceInCalendarQuarters;
}
differenceInCalendarQuarters = tmp7;
let differenceInCalendarWeeks = differenceInCalendarWeeks_mod;
if (!differenceInCalendarWeeks) {
  const obj4 = { default: differenceInCalendarWeeks };
  let tmp9 = obj4;
} else {
  tmp9 = differenceInCalendarWeeks;
}
differenceInCalendarWeeks = tmp9;
let differenceInCalendarYears = differenceInCalendarYears_mod;
if (!differenceInCalendarYears) {
  const obj5 = { default: differenceInCalendarYears };
  let tmp11 = obj5;
} else {
  tmp11 = differenceInCalendarYears;
}
differenceInCalendarYears = tmp11;
let differenceInHours = differenceInHours_mod;
if (!differenceInHours) {
  const obj6 = { default: differenceInHours };
  let tmp13 = obj6;
} else {
  tmp13 = differenceInHours;
}
differenceInHours = tmp13;
let differenceInMinutes = differenceInMinutes_mod;
if (!differenceInMinutes) {
  const obj7 = { default: differenceInMinutes };
  let tmp15 = obj7;
} else {
  tmp15 = differenceInMinutes;
}
differenceInMinutes = tmp15;
let differenceInSeconds = differenceInSeconds_mod;
if (!differenceInSeconds) {
  const obj8 = { default: differenceInSeconds };
  let tmp17 = obj8;
} else {
  tmp17 = differenceInSeconds;
}
differenceInSeconds = tmp17;
let _typeof = _typeof_mod;
if (!_typeof) {
  const obj9 = { default: _typeof };
  let tmp19 = obj9;
} else {
  tmp19 = _typeof;
}
_typeof = tmp19;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj10 = { default: requiredArgs };
  let tmp21 = obj10;
} else {
  tmp21 = requiredArgs;
}
requiredArgs = tmp21;

export default function intlFormatDistance(arg0, arg1, unit) {
  requiredArgs.default(2, arguments);
  const defaultResult1 = _typeof.default(arg0);
  const defaultResult2 = _typeof.default(arg1);
  if (null != unit) {
    if (unit.unit) {
      unit = undefined;
      if (null != unit) {
        unit = unit.unit;
      }
      if ("second" === unit) {
        let num2 = differenceInSeconds.default(defaultResult1, defaultResult2);
        let str = unit;
      } else if ("minute" === unit) {
        num2 = differenceInMinutes.default(defaultResult1, defaultResult2);
        str = unit;
      } else if ("hour" === unit) {
        num2 = differenceInHours.default(defaultResult1, defaultResult2);
        str = unit;
      } else if ("day" === unit) {
        num2 = differenceInCalendarDays.default(defaultResult1, defaultResult2);
        str = unit;
      } else if ("week" === unit) {
        num2 = differenceInCalendarWeeks.default(defaultResult1, defaultResult2);
        str = unit;
      } else if ("month" === unit) {
        num2 = differenceInCalendarMonths.default(defaultResult1, defaultResult2);
        str = unit;
      } else if ("quarter" === unit) {
        num2 = differenceInCalendarQuarters.default(defaultResult1, defaultResult2);
        str = unit;
      } else {
        num2 = 0;
        str = unit;
        if ("year" === unit) {
          num2 = differenceInCalendarYears.default(defaultResult1, defaultResult2);
          str = unit;
        }
      }
    }
    const _Intl = Intl;
    let locale;
    if (null != unit) {
      locale = unit.locale;
    }
    let localeMatcher;
    if (null != unit) {
      localeMatcher = unit.localeMatcher;
    }
    const obj3 = { localeMatcher, numeric: null, style: null };
    let str6;
    if (null != unit) {
      str6 = unit.numeric;
    }
    if (!str6) {
      str6 = "auto";
    }
    obj3.numeric = str6;
    let style;
    if (null != unit) {
      style = unit.style;
    }
    obj3.style = style;
    const relativeTimeFormat = new Intl.RelativeTimeFormat(locale, obj3);
    return relativeTimeFormat.format(num2, str);
  }
  const defaultResult3 = differenceInSeconds.default(defaultResult1, defaultResult2);
  const absolute = Math.abs(defaultResult3);
  if (absolute < daysInWeek.secondsInMinute) {
    num2 = differenceInSeconds.default(defaultResult1, defaultResult2);
    str = "second";
  } else {
    const _Math6 = Math;
    const absolute1 = Math.abs(defaultResult3);
    if (absolute1 < daysInWeek.secondsInHour) {
      num2 = differenceInMinutes.default(defaultResult1, defaultResult2);
      str = "minute";
    } else {
      const _Math7 = Math;
      const absolute2 = Math.abs(defaultResult3);
      if (absolute2 < daysInWeek.secondsInDay) {
        const _Math = Math;
        if (Math.abs(differenceInCalendarDays.default(defaultResult1, defaultResult2)) < 1) {
          num2 = differenceInHours.default(defaultResult1, defaultResult2);
          str = "hour";
        }
      }
      const _Math2 = Math;
      const absolute3 = Math.abs(defaultResult3);
      if (absolute3 < daysInWeek.secondsInWeek) {
        num2 = differenceInCalendarDays.default(defaultResult1, defaultResult2);
        if (num2) {
          const _Math3 = Math;
          str = "day";
        }
      }
      const _Math4 = Math;
      const absolute4 = Math.abs(defaultResult3);
      if (absolute4 < daysInWeek.secondsInMonth) {
        num2 = differenceInCalendarWeeks.default(defaultResult1, defaultResult2);
        str = "week";
      } else {
        const _Math8 = Math;
        const absolute5 = Math.abs(defaultResult3);
        if (absolute5 < daysInWeek.secondsInQuarter) {
          num2 = differenceInCalendarMonths.default(defaultResult1, defaultResult2);
          str = "month";
        } else {
          const _Math5 = Math;
          const absolute6 = Math.abs(defaultResult3);
          if (absolute6 < daysInWeek.secondsInYear) {
            if (differenceInCalendarQuarters.default(defaultResult1, defaultResult2) < 4) {
              num2 = differenceInCalendarQuarters.default(defaultResult1, defaultResult2);
              str = "quarter";
            }
          }
          num2 = differenceInCalendarYears.default(defaultResult1, defaultResult2);
          str = "year";
        }
      }
    }
  }
};
export default exports.default;