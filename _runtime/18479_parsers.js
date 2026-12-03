// _runtime/18479_parsers.js
import _mod18480 from "metro/18480__.js";
import _mod18482 from "metro/18482__.js";
import _mod18485 from "metro/18485__.js";
import _mod18486 from "metro/18486__.js";
import _mod18487 from "metro/18487__.js";
import _mod18488 from "metro/18488__.js";
import _mod18489 from "metro/18489__.js";
import _mod18490 from "metro/18490__.js";
import _mod18491 from "metro/18491__.js";
import _mod18492 from "metro/18492__.js";
import _mod18494 from "metro/18494__.js";
import _mod18496 from "metro/18496__.js";
import _mod18497 from "metro/18497__.js";
import _mod18498 from "metro/18498__.js";
import _mod18500 from "metro/18500__.js";
import _mod18501 from "metro/18501__.js";
import _mod18502 from "metro/18502__.js";
import _mod18504 from "metro/18504__.js";
import _mod18505 from "metro/18505__.js";
import _mod18506 from "metro/18506__.js";
import _mod18507 from "metro/18507__.js";
import _mod18508 from "metro/18508__.js";
import _mod18509 from "metro/18509__.js";
import _mod18510 from "metro/18510__.js";
import _mod18511 from "metro/18511__.js";
import _mod18512 from "metro/18512__.js";
import _mod18513 from "metro/18513__.js";
import _mod18514 from "metro/18514__.js";
import _mod18515 from "metro/18515__.js";
import _mod18516 from "metro/18516__.js";
import _mod18517 from "metro/18517__.js";

const point = {
  G: null,
  y: null,
  Y: null,
  R: null,
  u: null,
  Q: null,
  q: null,
  M: null,
  L: null,
  w: null,
  I: null,
  d: null,
  D: null,
  E: null,
  e: null,
  c: null,
  i: null,
  a: null,
  b: null,
  B: null,
  h: null,
  H: null,
  K: null,
  k: null,
  m: null,
  s: null,
  S: null,
  X: null,
  x: null,
  t: null,
  T: null,
};
const eraParser = new _mod18480.EraParser();
point.G = eraParser;
const yearParser = new _mod18482.YearParser();
point.y = yearParser;
const localWeekYearParser = new _mod18485.LocalWeekYearParser();
point.Y = localWeekYearParser;
const iSOWeekYearParser = new _mod18486.ISOWeekYearParser();
point.R = iSOWeekYearParser;
const extendedYearParser = new _mod18487.ExtendedYearParser();
point.u = extendedYearParser;
const quarterParser = new _mod18488.QuarterParser();
point.Q = quarterParser;
const standAloneQuarterParser = new _mod18489.StandAloneQuarterParser();
point.q = standAloneQuarterParser;
const monthParser = new _mod18490.MonthParser();
point.M = monthParser;
const standAloneMonthParser = new _mod18491.StandAloneMonthParser();
point.L = standAloneMonthParser;
const localWeekParser = new _mod18492.LocalWeekParser();
point.w = localWeekParser;
const iSOWeekParser = new _mod18494.ISOWeekParser();
point.I = iSOWeekParser;
const dateParser = new _mod18496.DateParser();
point.d = dateParser;
const dayOfYearParser = new _mod18497.DayOfYearParser();
point.D = dayOfYearParser;
const dayParser = new _mod18498.DayParser();
point.E = dayParser;
const localDayParser = new _mod18500.LocalDayParser();
point.e = localDayParser;
const standAloneLocalDayParser = new _mod18501.StandAloneLocalDayParser();
point.c = standAloneLocalDayParser;
const iSODayParser = new _mod18502.ISODayParser();
point.i = iSODayParser;
const aMPMParser = new _mod18504.AMPMParser();
point.a = aMPMParser;
const aMPMMidnightParser = new _mod18505.AMPMMidnightParser();
point.b = aMPMMidnightParser;
const dayPeriodParser = new _mod18506.DayPeriodParser();
point.B = dayPeriodParser;
const hour1to12Parser = new _mod18507.Hour1to12Parser();
point.h = hour1to12Parser;
const hour0to23Parser = new _mod18508.Hour0to23Parser();
point.H = hour0to23Parser;
const hour0To11Parser = new _mod18509.Hour0To11Parser();
point.K = hour0To11Parser;
const hour1To24Parser = new _mod18510.Hour1To24Parser();
point.k = hour1To24Parser;
const minuteParser = new _mod18511.MinuteParser();
point.m = minuteParser;
const secondParser = new _mod18512.SecondParser();
point.s = secondParser;
const fractionOfSecondParser = new _mod18513.FractionOfSecondParser();
point.S = fractionOfSecondParser;
const iSOTimezoneWithZParser = new _mod18514.ISOTimezoneWithZParser();
point.X = iSOTimezoneWithZParser;
const iSOTimezoneParser = new _mod18515.ISOTimezoneParser();
point.x = iSOTimezoneParser;
const timestampSecondsParser = new _mod18516.TimestampSecondsParser();
point.t = timestampSecondsParser;
const timestampMillisecondsParser = new _mod18517.TimestampMillisecondsParser();
point.T = timestampMillisecondsParser;

export const parsers = point;
