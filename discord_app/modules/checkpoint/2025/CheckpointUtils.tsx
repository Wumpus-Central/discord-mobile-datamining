// === Module 6268: CheckpointUtils ===

// Module 6268 (CheckpointUtils)
import util from "util" /* 1114 */;
import TimeUtils from "TimeUtils" /* 5530 */;
import getTimestampString from "getTimestampString" /* 6269 */;
import _modDef6270 from "module_6270" /* 6270 */;
import _modDef6271 from "module_6271" /* 6271 */;
import _modDef6272 from "module_6272" /* 6272 */;
import _modDef6273 from "module_6273" /* 6273 */;
import _modDef6274 from "module_6274" /* 6274 */;
import _modDef6275 from "module_6275" /* 6275 */;
import _modDef6276 from "module_6276" /* 6276 */;
import _modDef6277 from "module_6277" /* 6277 */;
import _modDef6278 from "module_6278" /* 6278 */;
import _modDef6279 from "module_6279" /* 6279 */;
import size from "module_2" /* 2 */;

const items = [TimeUtils.TimeUnits.HOURS, TimeUtils.TimeUnits.MINUTES];
const result = size.fileFinishedImporting("modules/checkpoint/2025/CheckpointUtils.tsx");

export function getVoiceDurationString(totalVoiceMinutes) {
  const timeAndUnit = TimeUtils.getTimeAndUnit(totalVoiceMinutes, items);
  ({ time, unit } = timeAndUnit);
  const time2 = getTimestampString.getAbbreviatedFormatter();
  if (null == time) {
    const intl3 = util.intl;
    return intl3.formatToPlainString(time2.minutes, { minutes: 0 });
  } else {
    const _Math = Math;
    const rounded = Math.round(time);
    if (unit === TimeUtils.TimeUnits.HOURS) {
      const intl2 = util.intl;
      const obj3 = { hours: rounded };
      let formatToPlainStringResult = intl2.formatToPlainString(time2.hours, obj3);
    } else {
      const intl = util.intl;
      const obj4 = { minutes: rounded };
      formatToPlainStringResult = intl.formatToPlainString(time2.minutes, obj4);
    }
    return formatToPlainStringResult;
  }
}
export function getAccessibleVoiceDurationString(rounded) {
  const timeAndUnit = TimeUtils.getTimeAndUnit(rounded, items);
  let num = timeAndUnit.time;
  if (num == null) {
    num = 0;
  }
  rounded = Math.round(num);
  if (timeAndUnit.unit === TimeUtils.TimeUnits.HOURS) {
    const intl2 = util.intl;
    const obj2 = { hours: rounded };
    let formatToPlainStringResult = intl2.formatToPlainString(util.t.xCjYxK, obj2);
  } else {
    const intl = util.intl;
    const obj3 = { minutes: rounded };
    formatToPlainStringResult = intl.formatToPlainString(util.t.iXLF9W, obj3);
  }
  return formatToPlainStringResult;
}
export function getCardAssetUrl(cardId) {
  if (0 === cardId) {
    return _modDef6270;
  } else if (1 === cardId) {
    return _modDef6271;
  } else if (2 === cardId) {
    return _modDef6272;
  } else if (3 === cardId) {
    return _modDef6273;
  } else if (4 === cardId) {
    return _modDef6274;
  } else if (5 === cardId) {
    return _modDef6275;
  } else if (6 === cardId) {
    return _modDef6276;
  } else if (7 === cardId) {
    return _modDef6277;
  } else if (8 === cardId) {
    return _modDef6278;
  } else {
    return _modDef6279;
  }
}
export function getCheckpointPowerBarUnits(checkpointData) {
  return Math.min(Math.max(Math.round(checkpointData / 10), 1), 9);
}