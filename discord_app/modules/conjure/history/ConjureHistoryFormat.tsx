// discord_app/modules/conjure/history/ConjureHistoryFormat.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import DateUtils from "../../../utils/DateUtils.tsx";
import getTimestampString from "../../notification_center/getTimestampString.tsx";
import size from "../../../../_runtime/metro/00002__.js";

function formatHistoryBackupTime(parsed, nowMs) {
  const obj = DateUtils;
  const dateFormatResult = obj.dateFormat(new Date(parsed), "LT");
  const date1 = new Date(parsed);
  date1.setHours(0, 0, 0, 0);
  const time = date1.getTime();
  const date2 = new Date(nowMs);
  date2.setHours(0, 0, 0, 0);
  const time1 = date2.getTime();
  if (time === time1) {
    const intl2 = util.intl;
    const _HermesInternal3 = HermesInternal;
    return "" + intl2.string(_modDef4499.CADyoV) + ", " + dateFormatResult;
  } else {
    const _Date = Date;
    const date3 = new Date(time1);
    date3.setDate(date3.getDate() - 1);
    if (time === date3.getTime()) {
      const intl = util.intl;
      const _HermesInternal2 = HermesInternal;
      return "" + intl.string(_modDef4499.mghe4b) + ", " + dateFormatResult;
    } else {
      const _Date2 = Date;
      const date4 = new Date(parsed);
      const _Date3 = Date;
      const fullYear = date4.getFullYear();
      const date5 = new Date(nowMs);
      const _Date4 = Date;
      const fullYear1 = date5.getFullYear();
      const date6 = new Date(parsed);
      const date7 = { month: "short", day: "numeric", year: "numeric" };
      const _HermesInternal = HermesInternal;
      return "" + date6.toLocaleDateString(util.intl.currentLocale, date7) + ", " + dateFormatResult;
    }
  }
  const date = new Date(parsed);
}
function startOfDayMs(arg0) {
  const date = new Date(arg0);
  date.setHours(0, 0, 0, 0);
  return date.getTime();
}
function formatHistoryDay(arg0, nowMs) {
  const date = new Date(arg0);
  date.setHours(0, 0, 0, 0);
  const time = date.getTime();
  const date1 = new Date(nowMs);
  date1.setHours(0, 0, 0, 0);
  const time1 = date1.getTime();
  if (time === time1) {
    const intl2 = util.intl;
    return intl2.string(_modDef4499.CADyoV);
  } else {
    const _Date = Date;
    const date2 = new Date(time1);
    date2.setDate(date2.getDate() - 1);
    if (time === date2.getTime()) {
      const intl = util.intl;
      return intl.string(_modDef4499.mghe4b);
    } else {
      const _Date2 = Date;
      const date3 = new Date(arg0);
      const _Date3 = Date;
      const fullYear = date3.getFullYear();
      const date4 = new Date(nowMs);
      const _Date4 = Date;
      const fullYear1 = date4.getFullYear();
      const date5 = new Date(arg0);
      const date6 = { weekday: "long", month: "long", day: "numeric", year: "numeric" };
      return date5.toLocaleDateString(util.intl.currentLocale, date6);
    }
  }
}
let c3 = "Manual restore point";
const result = size.fileFinishedImporting("modules/conjure/history/ConjureHistoryFormat.tsx");

export function parseTimestampMs(authoredAt) {
  const parsed = Date.parse(authoredAt);
  let tmp2 = null;
  if (!Number.isNaN(parsed)) {
    tmp2 = parsed;
  }
  return tmp2;
}
export function formatAuthoredAt(authored_at) {
  const parsed = Date.parse(authored_at);
  let tmp2 = null;
  if (!Number.isNaN(parsed)) {
    tmp2 = parsed;
  }
  if (null == tmp2) {
    let obj = { relative: null, absolute: null };
  } else {
    obj = { relative: null, absolute: null };
    const obj3 = { seconds: null, getFormatter: null };
    const _Math = Math;
    const _Math2 = Math;
    const _Date = Date;
    obj3.seconds = Math.max(0, Math.round((Date.now() - tmp2) / 1000));
    obj3.getFormatter = getTimestampString.getFullFormatter;
    obj.relative = getTimestampString.getDurationString(obj3);
    const _Date2 = Date;
    const date = new Date(tmp2);
    obj.absolute = DateUtils.dateFormat(date, "LLL");
  }
  return obj;
}
export function formatHistoryTime(parseTimestampMsResult) {
  const obj = DateUtils;
  return obj.dateFormat(new Date(parseTimestampMsResult), "LT");
}
export function formatHistoryDateTime(arg0) {
  const obj = DateUtils;
  return obj.dateFormat(new Date(arg0), "LLL");
}
export { formatHistoryBackupTime };
export { formatHistoryDay };
export function groupHistoryByDay(items, getMs, nowMs) {
  items = [];
  const iter = items[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    let tmp3 = getMs(nextResult);
    let tmp4 = tmp3;
    let str = "unknown";
    if (null != tmp3) {
      let _String = String;
      str = String(startOfDayMs(tmp4));
    }
    let tmp7 = str;
    let tmp8 = items[items.length - 1];
    let tmp9 = tmp8;
    if (null != tmp8) {
      if (tmp9.key === tmp7) {
        let items1 = tmp9.items;
        let arr = items1.push(tmp2);
        continue;
      }
    }
    let obj = { key: null, label: null, items: null };
    obj.key = tmp7;
    let tmp14 = null;
    if (null != tmp4) {
      tmp14 = formatHistoryDay(tmp4, nowMs);
    }
    obj.label = tmp14;
    let items2 = [tmp2];
    obj.items = items2;
    let arr2 = items.push(obj);
  }
  return items;
}
export function versionTitle(subject, arg1) {
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  const str = subject.replace(/^(Build|Turn):\s*/, "");
  let trimmed = subject
    .replace(/^(Build|Turn):\s*/, "")
    .replace(/\s+/g, " ")
    .trim();
  let tmp2 = null;
  if ("" !== trimmed) {
    tmp2 = null;
    if ("Deploy" !== trimmed) {
      if (obj.test(trimmed)) {
        const intl = util.intl;
        trimmed = intl.string(_modDef4499.Vk8vB1);
      }
      tmp2 = trimmed;
      obj = /^Restore version [0-9a-f]{7,40}$/;
    }
  }
  if (null == tmp2) {
    const intl2 = util.intl;
    const stringResult = intl2.string(_modDef4499.sFC5fT);
    const obj2 = { short: stringResult, full: stringResult };
    let obj3 = obj2;
  } else {
    let combined = tmp2;
    if (tmp2.length > 90) {
      const substr = tmp2.slice(0, 89);
      const _HermesInternal = HermesInternal;
      combined = "" + substr.trimEnd() + "\u2026";
    }
    obj3 = { short: combined, full: tmp2 };
  }
  let tmp12 = obj3;
  if (flag) {
    const obj4 = { short: null, full: null };
    const intl3 = util.intl;
    const obj5 = { title: obj3.short };
    obj4.short = intl3.formatToPlainString(_modDef4499.Z4n6LX, obj5);
    const intl4 = util.intl;
    const obj6 = { title: obj3.full };
    obj4.full = intl4.formatToPlainString(_modDef4499.Z4n6LX, obj6);
    tmp12 = obj4;
  }
  return tmp12;
}
export function namedVersionTitle(subject) {
  const str = subject.replace(/^(Build|Turn):\s*/, "");
  let trimmed = subject
    .replace(/^(Build|Turn):\s*/, "")
    .replace(/\s+/g, " ")
    .trim();
  let tmp2 = null;
  if ("" !== trimmed) {
    tmp2 = null;
    if ("Deploy" !== trimmed) {
      if (obj.test(trimmed)) {
        const intl = util.intl;
        trimmed = intl.string(_modDef4499.Vk8vB1);
      }
      tmp2 = trimmed;
      obj = /^Restore version [0-9a-f]{7,40}$/;
    }
  }
  return tmp2;
}
export function historyEnvironmentLabel(environment) {
  const intl = util.intl;
  if ("preview" === environment) {
    let S65Rv3 = _modDef4499.Ebk40C;
  } else {
    S65Rv3 = _modDef4499.S65Rv3;
  }
  return intl.string(S65Rv3);
}
export function historyDatabaseTitle(environment, sharedDatabase) {
  const intl = util.intl;
  const string = intl.string;
  if (sharedDatabase) {
    let stringResult = string(_modDef4499.h3WBgO);
  } else {
    if ("preview" === environment) {
      let yLsAhA = _modDef4499.cjJdqL;
    } else {
      yLsAhA = _modDef4499.yLsAhA;
    }
    stringResult = string(yLsAhA);
  }
  return stringResult;
}
export function historyPreviewSha(data) {
  let previewSha = data.previewSha;
  if (previewSha == null) {
    const first = data.entries[0];
    let sha;
    if (first != null) {
      sha = first.sha;
    }
    previewSha = sha;
  }
  if (previewSha == null) {
    previewSha = null;
  }
  return previewSha;
}
export function visibleBackups(points, arg1) {
  let substr = points;
  if (!arg1) {
    substr = points.slice(0, 3);
  }
  return { shown: substr, collapsible: points.length > 3 };
}
export function backupRow(createdAt, restoreToMs, nowMs) {
  const parsed = Date.parse(createdAt.createdAt);
  let tmp2 = null;
  if (!Number.isNaN(parsed)) {
    tmp2 = parsed;
  }
  nowMs = undefined;
  if (nowMs != null) {
    nowMs = nowMs.nowMs;
  }
  if (nowMs == null) {
    const _Date = Date;
    nowMs = Date.now();
  }
  let flag;
  if (nowMs != null) {
    flag = nowMs.sharedDatabase;
  }
  if (flag == null) {
    flag = false;
  }
  let tmp4 = null;
  if (null != tmp2) {
    tmp4 = formatHistoryBackupTime(tmp2, nowMs);
  }
  let dateFormatResult = null;
  if (null != tmp2) {
    const _Date2 = Date;
    const date = new Date(tmp2);
    dateFormatResult = DateUtils.dateFormat(date, "LLL");
  }
  const origin = createdAt.origin;
  if ("auto_deploy" === origin) {
    if (!flag) {
      const intl4 = util.intl;
      let stringResult = intl4.string(_modDef4499.kOm6hN);
    } else if ("stable" === createdAt.deployEnvironment) {
      const intl6 = util.intl;
      stringResult = intl6.string(_modDef4499["4TpI2y"]);
    } else if ("preview" === createdAt.deployEnvironment) {
      const intl5 = util.intl;
      stringResult = intl5.string(_modDef4499.NdyxPu);
    }
    value = undefined;
    if (null != createdAt.sourceSha) {
      value = restoreToMs.get(createdAt.sourceSha);
    }
    if (null == value) {
      const obj2 = { title: stringResult, kind: null };
    }
    const obj3 = { title: value, kind: null };
    value = null;
    if (flag) {
      value = stringResult;
    }
    obj3.kind = value;
  } else {
    if ("undo" === origin) {
      const obj4 = { title: null, kind: null };
      const intl3 = util.intl;
      obj4.title = intl3.string(_modDef4499.VjJT5R);
      let obj5 = obj4;
    } else {
      const trimmed = createdAt.label.trim();
      if ("" !== trimmed) {
        if (trimmed !== c3) {
          obj5 = { title: trimmed, kind: null };
          const intl = util.intl;
          obj5.kind = intl.string(_modDef4499.wVzCFS);
        }
      }
      const obj6 = { title: null, kind: null };
      const intl2 = util.intl;
      obj6.title = intl2.string(_modDef4499.NBvxo0);
      obj5 = obj6;
    }
    const obj7 = { title: obj5.title, time: tmp4, fullTime: dateFormatResult, restoreToMs: null, detail: null };
    let tmp37 = null;
    if (!createdAt.expired) {
      tmp37 = tmp2;
    }
    obj7.restoreToMs = tmp37;
    items = [tmp4, obj5.kind];
    const found = items.filter((item) => null != item);
    obj7.detail = found.join(" \u00B7 ");
    return obj7;
  }
}
export function historyRewindCopy(arg0, arg1) {
  const obj = DateUtils;
  const dateFormatResult = obj.dateFormat(new Date(arg1), "LLL");
  if ("stable" === arg0) {
    const obj2 = { title: null, body: null, confirmText: null, critical: true };
    const intl2 = util.intl;
    obj2.title = intl2.string(_modDef4499.G9wD92);
    const intl3 = util.intl;
    const obj3 = { time: dateFormatResult };
    obj2.body = intl3.formatToPlainString(_modDef4499.vyxJO8, obj3);
    const intl4 = util.intl;
    obj2.confirmText = intl4.string(_modDef4499.kap49k);
    let obj4 = obj2;
  } else {
    obj4 = { title: null, body: null, confirmText: null, critical: false };
    const intl5 = util.intl;
    obj4.title = intl5.string(_modDef4499.rR8rgj);
    const intl6 = util.intl;
    const intl7 = util.intl;
    if ("preview" === arg0) {
      let S65Rv3 = _modDef4499.Ebk40C;
    } else {
      S65Rv3 = _modDef4499.S65Rv3;
    }
    const obj5 = { environment: intl7.string(S65Rv3), time: dateFormatResult };
    obj4.body = intl6.formatToPlainString(_modDef4499.KfgzUO, obj5);
    const intl = util.intl;
    obj4.confirmText = intl.string(_modDef4499.XfeFw5);
  }
  return obj4;
}
export function matchingPreviewBackup(sha, _require) {
  let tmp = null;
  const iter = _require[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp3 = nextResult;
    let expired = "auto_deploy" !== nextResult.origin;
    if (!expired) {
      expired = "preview" !== tmp3.environment;
    }
    if (!expired) {
      expired = "preview" !== tmp3.deployEnvironment;
    }
    if (!expired) {
      expired = tmp3.sourceSha !== sha.sha;
    }
    if (!expired) {
      expired = tmp3.expired;
    }
    if (!expired) {
      let tmp9 = null == tmp;
      if (!tmp9) {
        tmp9 = tmp3.createdAt < tmp.createdAt;
      }
      if (tmp9) {
        tmp = nextResult;
      }
    }
    continue;
  }
  return tmp;
}
