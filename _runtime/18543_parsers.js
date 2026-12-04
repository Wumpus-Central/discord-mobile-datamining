// _runtime/18543_parsers.js
import _mod18544 from "metro/18544__.js";
import _mod18546 from "metro/18546__.js";
import _mod18549 from "metro/18549__.js";
import _mod18550 from "metro/18550__.js";
import _mod18551 from "metro/18551__.js";
import _mod18552 from "metro/18552__.js";
import _mod18553 from "metro/18553__.js";
import _mod18554 from "metro/18554__.js";
import _mod18555 from "metro/18555__.js";
import _mod18556 from "metro/18556__.js";
import _mod18558 from "metro/18558__.js";
import _mod18560 from "metro/18560__.js";
import _mod18561 from "metro/18561__.js";
import _mod18562 from "metro/18562__.js";
import _mod18564 from "metro/18564__.js";
import _mod18565 from "metro/18565__.js";
import _mod18566 from "metro/18566__.js";
import _mod18568 from "metro/18568__.js";
import _mod18569 from "metro/18569__.js";
import _mod18570 from "metro/18570__.js";
import _mod18571 from "metro/18571__.js";
import _mod18572 from "metro/18572__.js";
import _mod18573 from "metro/18573__.js";
import _mod18574 from "metro/18574__.js";
import _mod18575 from "metro/18575__.js";
import _mod18576 from "metro/18576__.js";
import _mod18577 from "metro/18577__.js";
import _mod18578 from "metro/18578__.js";
import _mod18579 from "metro/18579__.js";
import _mod18580 from "metro/18580__.js";
import _mod18581 from "metro/18581__.js";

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
const eraParser = new _mod18544.EraParser();
point.G = eraParser;
const yearParser = new _mod18546.YearParser();
point.y = yearParser;
const localWeekYearParser = new _mod18549.LocalWeekYearParser();
point.Y = localWeekYearParser;
const iSOWeekYearParser = new _mod18550.ISOWeekYearParser();
point.R = iSOWeekYearParser;
const extendedYearParser = new _mod18551.ExtendedYearParser();
point.u = extendedYearParser;
const quarterParser = new _mod18552.QuarterParser();
point.Q = quarterParser;
const standAloneQuarterParser = new _mod18553.StandAloneQuarterParser();
point.q = standAloneQuarterParser;
const monthParser = new _mod18554.MonthParser();
point.M = monthParser;
const standAloneMonthParser = new _mod18555.StandAloneMonthParser();
point.L = standAloneMonthParser;
const localWeekParser = new _mod18556.LocalWeekParser();
point.w = localWeekParser;
const iSOWeekParser = new _mod18558.ISOWeekParser();
point.I = iSOWeekParser;
const dateParser = new _mod18560.DateParser();
point.d = dateParser;
const dayOfYearParser = new _mod18561.DayOfYearParser();
point.D = dayOfYearParser;
const dayParser = new _mod18562.DayParser();
point.E = dayParser;
const localDayParser = new _mod18564.LocalDayParser();
point.e = localDayParser;
const standAloneLocalDayParser = new _mod18565.StandAloneLocalDayParser();
point.c = standAloneLocalDayParser;
const iSODayParser = new _mod18566.ISODayParser();
point.i = iSODayParser;
const aMPMParser = new _mod18568.AMPMParser();
point.a = aMPMParser;
const aMPMMidnightParser = new _mod18569.AMPMMidnightParser();
point.b = aMPMMidnightParser;
const dayPeriodParser = new _mod18570.DayPeriodParser();
point.B = dayPeriodParser;
const hour1to12Parser = new _mod18571.Hour1to12Parser();
point.h = hour1to12Parser;
const hour0to23Parser = new _mod18572.Hour0to23Parser();
point.H = hour0to23Parser;
const hour0To11Parser = new _mod18573.Hour0To11Parser();
point.K = hour0To11Parser;
const hour1To24Parser = new _mod18574.Hour1To24Parser();
point.k = hour1To24Parser;
const minuteParser = new _mod18575.MinuteParser();
point.m = minuteParser;
const secondParser = new _mod18576.SecondParser();
point.s = secondParser;
const fractionOfSecondParser = new _mod18577.FractionOfSecondParser();
point.S = fractionOfSecondParser;
const iSOTimezoneWithZParser = new _mod18578.ISOTimezoneWithZParser();
point.X = iSOTimezoneWithZParser;
const iSOTimezoneParser = new _mod18579.ISOTimezoneParser();
point.x = iSOTimezoneParser;
const timestampSecondsParser = new _mod18580.TimestampSecondsParser();
point.t = timestampSecondsParser;
const timestampMillisecondsParser = new _mod18581.TimestampMillisecondsParser();
point.T = timestampMillisecondsParser;

export const parsers = point;
