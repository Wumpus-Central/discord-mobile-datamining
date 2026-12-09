// === Module 6146: CheckpointUtils ===

// Module 6146 (CheckpointUtils)
import util from "util" /* 1113 */;
import TimeUtils from "TimeUtils" /* 5419 */;
import getTimestampString from "getTimestampString" /* 6147 */;
import _modDef6148 from "module_6148" /* 6148 */;
import _modDef6149 from "module_6149" /* 6149 */;
import _modDef6150 from "module_6150" /* 6150 */;
import _modDef6151 from "module_6151" /* 6151 */;
import _modDef6152 from "module_6152" /* 6152 */;
import _modDef6153 from "module_6153" /* 6153 */;
import _modDef6154 from "module_6154" /* 6154 */;
import _modDef6155 from "module_6155" /* 6155 */;
import _modDef6156 from "module_6156" /* 6156 */;
import _modDef6157 from "module_6157" /* 6157 */;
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
    return _modDef6148;
  } else if (1 === cardId) {
    return _modDef6149;
  } else if (2 === cardId) {
    return _modDef6150;
  } else if (3 === cardId) {
    return _modDef6151;
  } else if (4 === cardId) {
    return _modDef6152;
  } else if (5 === cardId) {
    return _modDef6153;
  } else if (6 === cardId) {
    return _modDef6154;
  } else if (7 === cardId) {
    return _modDef6155;
  } else if (8 === cardId) {
    return _modDef6156;
  } else {
    return _modDef6157;
  }
}
export function getCheckpointPowerBarUnits(checkpointData) {
  return Math.min(Math.max(Math.round(checkpointData / 10), 1), 9);
}