// discord_app/utils/DateUtils.tsx
import LoggerDefault from "../modules/debug/Logger.tsx";
import util from "../intl/index.native.tsx";
import preloaded_user_settings from "../../discord_common/js/packages/protos/discord_protos/discord_users/v1/preloaded_user_settings.tsx";
import _modDef2175 from "../../_runtime/metro/02175__.js";
import onTimezoneChangeDefault from "../modules/date/onTimezoneChange.android.tsx";
import UserSettings from "../modules/user_settings/UserSettings.tsx";
import SystemDateFormatter from "../modules/system_date_format/SystemDateFormatter.native.tsx";
import makeDateFormatterDefault from "../lib/makeDateFormatter.tsx";
import LocaleStore from "../modules/user_settings/LocaleStore.tsx";
import Dispatcher_mod from "../Dispatcher.tsx";

require = fn;
function resetCache() {
  closure_6 = Object.create(null);
}
function syncHourCycleToIntlConfig() {
  const TimestampHourCycle = UserSettings.TimestampHourCycle;
  const setting = TimestampHourCycle.getSetting();
  let result = setting !== preloaded_user_settings.TimestampHourCycle.AUTO;
  if (result) {
    result = SystemDateFormatter.supportsSystemDateFormatter();
    const tmp4Result = SystemDateFormatter;
  }
  const values = Object.values(util.intl.formatConfig.time);
  const iter = values[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp13 = nextResult;
    let tmp14 = null != nextResult;
    if (tmp14) {
      tmp14 = "hour" in tmp13;
    }
    if (tmp14) {
      if (result) {
        if (setting === preloaded_user_settings.TimestampHourCycle.H12) {
          tmp13.hourCycle = "h12";
        }
      }
      if (result) {
        if (setting === preloaded_user_settings.TimestampHourCycle.H23) {
          tmp13.hourCycle = "h23";
        }
      }
      delete tmp2[tmp];
    }
    continue;
  }
}
function differenceInCalendarDays(date, date2) {
  let tmp = typeof date === "string";
  if (typeof date !== "string") {
    tmp = typeof date === "number";
  }
  if (!tmp) {
    const _Date = Date;
    tmp = date instanceof Date;
  }
  if (!tmp) {
    const obj = { d: date };
    logger.error("Invalid date given to startOfDay", obj);
    const _Date2 = Date;
    date = new Date();
  }
  const date1 = new Date(date);
  const time = date1.getTime();
  let tmp10 = typeof date2 === "string";
  const result = Math.floor((time - 60000 * date1.getTimezoneOffset()) / c5) * c5;
  if (typeof date2 !== "string") {
    tmp10 = typeof date2 === "number";
  }
  if (!tmp10) {
    const _Date3 = Date;
    tmp10 = date2 instanceof Date;
  }
  if (!tmp10) {
    const obj2 = { d: date2 };
    logger.error("Invalid date given to startOfDay", obj2);
    const _Date4 = Date;
    date2 = new Date();
  }
  const date3 = new Date(date2);
  const time1 = date3.getTime();
  return Math.floor((result - Math.floor((time1 - 60000 * date3.getTimezoneOffset()) / c5) * c5) / c5);
}
function dateFormat(date, LL, setting) {
  let obj2 = date;
  if (!obj.isMoment(date)) {
    obj2 = _modDef2175(date);
  }
  obj = _modDef2175;
  if (setting == null) {
    const TimestampHourCycle = UserSettings.TimestampHourCycle;
    setting = TimestampHourCycle.getSetting();
  }
  const combined = "" + obj2.locale() + ":" + LL + ":" + setting;
  let tmp7 = closure_6[combined];
  if (null == tmp7) {
    const tmp9 = makeDateFormatterDefault(LL);
    closure_6[combined] = tmp9;
    tmp7 = tmp9;
  }
  const localeResult = obj2.locale();
  let toDateResult = date;
  if (tmpResult.isMoment(date)) {
    toDateResult = date.toDate();
  }
  return tmp7(toDateResult);
}
const logger = new LoggerDefault("DateUtils");
let c5 = 86400000;
let closure_6 = Object.create(null);
LocaleStore.addChangeListener(resetCache);
onTimezoneChangeDefault(resetCache);
let Dispatcher = Dispatcher_mod;
const subscription = Dispatcher.subscribe("USER_SETTINGS_PROTO_UPDATE", syncHourCycleToIntlConfig);
let Dispatcher = Dispatcher_mod;
const subscription1 = Dispatcher.subscribe("CONNECTION_OPEN", syncHourCycleToIntlConfig);
const items = [
  { key: "days", millisecondsInUnit: 86400000 },
  { key: "hours", millisecondsInUnit: 3600000 },
  { key: "minutes", millisecondsInUnit: 60000 },
  { key: "seconds", millisecondsInUnit: 1000 },
];
const size = fn(2);
let result = size.fileFinishedImporting("utils/DateUtils.tsx");

export { differenceInCalendarDays };
export function differenceInDays(date, date1) {
  const time = date.getTime();
  return (time - date1.getTime()) / c5;
}
export function isSameHourMoment(toDate, toDate2) {
  const toDateResult = toDate.toDate();
  const toDateResult1 = toDate2.toDate();
  let tmp = Math.abs(+toDateResult - +toDateResult1) <= 3600000;
  if (tmp) {
    const hours = toDateResult.getHours();
    tmp = hours === toDateResult1.getHours();
  }
  return tmp;
}
export function isSameDay(timestamp, timestamp2) {
  let tmp = Math.abs(+timestamp - +timestamp2) <= c5;
  if (tmp) {
    tmp = timestamp.getDate() === timestamp2.getDate();
    const date = timestamp.getDate();
  }
  return tmp;
}
export function isWithinInterval(timestamp, timestamp2, arg2) {
  return Math.abs(timestamp.valueOf() - timestamp2.valueOf()) < arg2;
}
export function uses12HourClock() {
  if (obj.supportsSystemDateFormatter()) {
    const TimestampHourCycle = UserSettings.TimestampHourCycle;
    const setting = TimestampHourCycle.getSetting();
    let tmp5 = setting === preloaded_user_settings.TimestampHourCycle.H12;
    if (!tmp5) {
      let tmp6 = setting !== preloaded_user_settings.TimestampHourCycle.H23;
      if (tmp6) {
        const _Intl = Intl;
        const dateTimeFormat = new Intl.DateTimeFormat(LocaleStore.locale, { hour: "numeric" });
        let flag = dateTimeFormat.resolvedOptions().hour12;
        if (flag == null) {
          flag = false;
        }
        tmp6 = flag;
      }
      tmp5 = tmp6;
    }
    return tmp5;
  } else {
    const localeDataResult = _modDef2175.localeData();
    return _modDef2175.localeData().longDateFormat("LT").includes("h");
  }
  obj = SystemDateFormatter;
}
export { dateFormat };
export function calendarFormat(timestamp, arg1) {
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  const obj3 = _modDef2175();
  const localeDataResult = _modDef2175.localeData();
  let toDateResult = timestamp;
  if (obj4.isMoment(timestamp)) {
    toDateResult = timestamp.toDate();
  }
  const tmp3Result = differenceInCalendarDays(toDateResult, obj3.toDate());
  if (tmp3Result < -1) {
    return dateFormat(timestamp, "L LT", setting);
  } else {
    let str2 = "lastDay";
    if (tmp3Result >= 0) {
      if (tmp3Result < 1) {
        str2 = "sameDay";
        if (flag) {
          return dateFormat(timestamp, "LT", setting);
        }
      } else {
        let str = "sameElse";
        if (tmp3Result < 2) {
          str = "nextDay";
        }
        str2 = str;
      }
    }
    let tmp8 = timestamp;
    if (!tmpResult.isMoment(timestamp)) {
      tmp8 = _modDef2175(timestamp);
    }
    return dateFormat(timestamp, localeDataResult.calendar(str2, tmp8, obj3), setting);
  }
  obj4 = _modDef2175;
}
export function calendarFormatCompact(timestamp, arg1) {
  const obj3 = _modDef2175();
  const localeDataResult = _modDef2175.localeData();
  let toDateResult = timestamp;
  if (obj4.isMoment(timestamp)) {
    toDateResult = timestamp.toDate();
  }
  const tmp2Result = differenceInCalendarDays(toDateResult, obj3.toDate());
  if (0 === tmp2Result) {
    return tmp5(timestamp, "LT", arg1);
  } else if (-1 === tmp2Result) {
    let tmp6 = timestamp;
    if (!tmpResult.isMoment(timestamp)) {
      tmp6 = _modDef2175(timestamp);
    }
    let str2 = localeDataResult.calendar("lastDay", tmp6, obj3);
    tmpResult = _modDef2175;
  } else {
    str2 = "L";
    if (tmp2Result > -7) {
      str2 = "dddd";
    }
  }
  obj4 = _modDef2175;
}
export function dateStringToMoment(arg0) {
  if (arg0.length >= 200) {
    const _Error = Error;
    const error = new Error("Date string exceeds maximum length");
    throw error;
  } else {
    return _modDef2175(arg0);
  }
}
export function accessibilityLabelCalendarFormat(timestamp) {
  const date = new Date();
  const tmp4 = differenceInCalendarDays(timestamp, date);
  let str = "sameElse";
  if (tmp4 >= -1) {
    let str2 = "lastDay";
    if (tmp4 >= 0) {
      let str3 = "sameDay";
      if (tmp4 >= 1) {
        let str4 = "sameElse";
        if (tmp4 < 2) {
          str4 = "nextDay";
        }
        str3 = str4;
      }
      str2 = str3;
    }
    str = str2;
  }
  let str5 = "LLL";
  if ("sameElse" !== str) {
    str5 = localeDataResult.calendar(str, _modDef2175(timestamp), _modDef2175(date));
    const tmp6 = _modDef2175(timestamp);
  }
  return dateFormat(timestamp, str5);
}
export function diffAsUnits(date, expiresAt) {
  let flag = arg2;
  if (arg2 === undefined) {
    flag = false;
  }
  let time;
  closure_1 = undefined;
  let num = 0;
  if (flag) {
    num = 1;
  }
  time = { days: 0, hours: 0, minutes: 0, seconds: num };
  if (date > expiresAt) {
    return time;
  } else {
    if (flag) {
      const _Number = Number;
      const _Number2 = Number;
      const sum = Number(date) + 1200;
      if (sum > Number(expiresAt)) {
        return time;
      }
    }
    const _Number3 = Number;
    const _Number4 = Number;
    closure_1 = Number(expiresAt) - Number(date);
    const item = items.forEach((item) => {
      ({ key, millisecondsInUnit } = item);
      time[key] = Math.floor(closure_1 / millisecondsInUnit);
      closure_1 = closure_1 - time[key] * millisecondsInUnit;
    });
    return time;
  }
}
export function unitsAsStrings(diffAsUnitsResult, time) {
  if (diffAsUnitsResult.days > 0) {
    const intl3 = util.intl;
    ({ days: obj3.days, hours: obj3.hours } = diffAsUnitsResult);
    let formatToPlainStringResult = intl3.formatToPlainString(time.days, { days: null, hours: null });
    const obj4 = { days: null, hours: null };
  } else if (diffAsUnitsResult.hours > 0) {
    const intl2 = util.intl;
    time = { hours: null, minutes: null };
    ({ hours: obj2.hours, minutes: obj2.minutes } = diffAsUnitsResult);
    formatToPlainStringResult = intl2.formatToPlainString(time.hours, time);
  } else {
    const intl = util.intl;
    const obj = { minutes: null };
    const _Math = Math;
    obj.minutes = Math.max(1, diffAsUnitsResult.minutes);
    formatToPlainStringResult = intl.formatToPlainString(time.minutes, obj);
  }
  return formatToPlainStringResult;
}
export function getESTDate() {
  const date = new Date();
  return new Date(new Date().toLocaleString("en-US", { timeZone: "America/New_York" }));
}
export function getMonthlyProgressPercentage() {
  const date1 = new Date(new Date().toLocaleString("en-US", { timeZone: "America/New_York" }));
  const fullYear = date1.getFullYear();
  const date = new Date();
  const date2 = new Date(fullYear, date1.getMonth() + 1, 0);
  return (date1.getDate() / new Date(fullYear, date1.getMonth() + 1, 0).getDate()) * 100;
}
export function getDaysRemainingInMonth() {
  const date1 = new Date(new Date().toLocaleString("en-US", { timeZone: "America/New_York" }));
  const fullYear = date1.getFullYear();
  const date = new Date();
  const date2 = new Date(fullYear, date1.getMonth() + 1, 0);
  return new Date(fullYear, date1.getMonth() + 1, 0).getDate() - date1.getDate();
}
export function formatDateForDatetimeLocal(arg0) {
  let str = "";
  if (null != arg0) {
    if (arg0.length >= 200) {
      const _Error = Error;
      const error = new Error("Date string exceeds maximum length");
      throw error;
    } else {
      str = _modDef2175(arg0).format("YYYY-MM-DDTHH:mm");
      const obj = _modDef2175(arg0);
    }
  }
  return str;
}
