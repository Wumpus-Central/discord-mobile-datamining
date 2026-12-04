// _runtime/18545_parsers.js
import _mod18546 from "metro/18546__.js";
import _mod18548 from "metro/18548__.js";
import _mod18551 from "metro/18551__.js";
import _mod18552 from "metro/18552__.js";
import _mod18553 from "metro/18553__.js";
import _mod18554 from "metro/18554__.js";
import _mod18555 from "metro/18555__.js";
import _mod18556 from "metro/18556__.js";
import _mod18557 from "metro/18557__.js";
import _mod18558 from "metro/18558__.js";
import _mod18560 from "metro/18560__.js";
import _mod18562 from "metro/18562__.js";
import _mod18563 from "metro/18563__.js";
import _mod18564 from "metro/18564__.js";
import _mod18566 from "metro/18566__.js";
import _mod18567 from "metro/18567__.js";
import _mod18568 from "metro/18568__.js";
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
import _mod18582 from "metro/18582__.js";
import _mod18583 from "metro/18583__.js";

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
const eraParser = new _mod18546.EraParser();
point.G = eraParser;
const yearParser = new _mod18548.YearParser();
point.y = yearParser;
const localWeekYearParser = new _mod18551.LocalWeekYearParser();
point.Y = localWeekYearParser;
const iSOWeekYearParser = new _mod18552.ISOWeekYearParser();
point.R = iSOWeekYearParser;
const extendedYearParser = new _mod18553.ExtendedYearParser();
point.u = extendedYearParser;
const quarterParser = new _mod18554.QuarterParser();
point.Q = quarterParser;
const standAloneQuarterParser = new _mod18555.StandAloneQuarterParser();
point.q = standAloneQuarterParser;
const monthParser = new _mod18556.MonthParser();
point.M = monthParser;
const standAloneMonthParser = new _mod18557.StandAloneMonthParser();
point.L = standAloneMonthParser;
const localWeekParser = new _mod18558.LocalWeekParser();
point.w = localWeekParser;
const iSOWeekParser = new _mod18560.ISOWeekParser();
point.I = iSOWeekParser;
const dateParser = new _mod18562.DateParser();
point.d = dateParser;
const dayOfYearParser = new _mod18563.DayOfYearParser();
point.D = dayOfYearParser;
const dayParser = new _mod18564.DayParser();
point.E = dayParser;
const localDayParser = new _mod18566.LocalDayParser();
point.e = localDayParser;
const standAloneLocalDayParser = new _mod18567.StandAloneLocalDayParser();
point.c = standAloneLocalDayParser;
const iSODayParser = new _mod18568.ISODayParser();
point.i = iSODayParser;
const aMPMParser = new _mod18570.AMPMParser();
point.a = aMPMParser;
const aMPMMidnightParser = new _mod18571.AMPMMidnightParser();
point.b = aMPMMidnightParser;
const dayPeriodParser = new _mod18572.DayPeriodParser();
point.B = dayPeriodParser;
const hour1to12Parser = new _mod18573.Hour1to12Parser();
point.h = hour1to12Parser;
const hour0to23Parser = new _mod18574.Hour0to23Parser();
point.H = hour0to23Parser;
const hour0To11Parser = new _mod18575.Hour0To11Parser();
point.K = hour0To11Parser;
const hour1To24Parser = new _mod18576.Hour1To24Parser();
point.k = hour1To24Parser;
const minuteParser = new _mod18577.MinuteParser();
point.m = minuteParser;
const secondParser = new _mod18578.SecondParser();
point.s = secondParser;
const fractionOfSecondParser = new _mod18579.FractionOfSecondParser();
point.S = fractionOfSecondParser;
const iSOTimezoneWithZParser = new _mod18580.ISOTimezoneWithZParser();
point.X = iSOTimezoneWithZParser;
const iSOTimezoneParser = new _mod18581.ISOTimezoneParser();
point.x = iSOTimezoneParser;
const timestampSecondsParser = new _mod18582.TimestampSecondsParser();
point.t = timestampSecondsParser;
const timestampMillisecondsParser = new _mod18583.TimestampMillisecondsParser();
point.T = timestampMillisecondsParser;

export const parsers = point;
