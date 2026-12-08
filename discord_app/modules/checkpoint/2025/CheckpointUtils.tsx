// === Module 6132: CheckpointUtils ===

// Module 6132 (CheckpointUtils)
import util from "util" /* 1113 */;
import TimeUtils from "TimeUtils" /* 5405 */;
import getTimestampString from "getTimestampString" /* 6133 */;
import _modDef6134 from "module_6134" /* 6134 */;
import _modDef6135 from "module_6135" /* 6135 */;
import _modDef6136 from "module_6136" /* 6136 */;
import _modDef6137 from "module_6137" /* 6137 */;
import _modDef6138 from "module_6138" /* 6138 */;
import _modDef6139 from "module_6139" /* 6139 */;
import _modDef6140 from "module_6140" /* 6140 */;
import _modDef6141 from "module_6141" /* 6141 */;
import _modDef6142 from "module_6142" /* 6142 */;
import _modDef6143 from "module_6143" /* 6143 */;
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
    return _modDef6134;
  } else if (1 === cardId) {
    return _modDef6135;
  } else if (2 === cardId) {
    return _modDef6136;
  } else if (3 === cardId) {
    return _modDef6137;
  } else if (4 === cardId) {
    return _modDef6138;
  } else if (5 === cardId) {
    return _modDef6139;
  } else if (6 === cardId) {
    return _modDef6140;
  } else if (7 === cardId) {
    return _modDef6141;
  } else if (8 === cardId) {
    return _modDef6142;
  } else {
    return _modDef6143;
  }
}
export function getCheckpointPowerBarUnits(checkpointData) {
  return Math.min(Math.max(Math.round(checkpointData / 10), 1), 9);
}