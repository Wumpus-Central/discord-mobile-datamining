// === Module 6180: CheckpointUtils ===

// Module 6180 (CheckpointUtils)
import util from "util" /* 1113 */;
import TimeUtils from "TimeUtils" /* 5453 */;
import getTimestampString from "getTimestampString" /* 6181 */;
import _modDef6182 from "module_6182" /* 6182 */;
import _modDef6183 from "module_6183" /* 6183 */;
import _modDef6184 from "module_6184" /* 6184 */;
import _modDef6185 from "module_6185" /* 6185 */;
import _modDef6186 from "module_6186" /* 6186 */;
import _modDef6187 from "module_6187" /* 6187 */;
import _modDef6188 from "module_6188" /* 6188 */;
import _modDef6189 from "module_6189" /* 6189 */;
import _modDef6190 from "module_6190" /* 6190 */;
import _modDef6191 from "module_6191" /* 6191 */;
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
    return _modDef6182;
  } else if (1 === cardId) {
    return _modDef6183;
  } else if (2 === cardId) {
    return _modDef6184;
  } else if (3 === cardId) {
    return _modDef6185;
  } else if (4 === cardId) {
    return _modDef6186;
  } else if (5 === cardId) {
    return _modDef6187;
  } else if (6 === cardId) {
    return _modDef6188;
  } else if (7 === cardId) {
    return _modDef6189;
  } else if (8 === cardId) {
    return _modDef6190;
  } else {
    return _modDef6191;
  }
}
export function getCheckpointPowerBarUnits(checkpointData) {
  return Math.min(Math.max(Math.round(checkpointData / 10), 1), 9);
}