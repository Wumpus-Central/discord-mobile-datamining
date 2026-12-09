// discord_app/modules/timestamp_autocomplete/TimestampSuggestionUtils.tsx
import util from "../../intl/index.native.tsx";
import _modDef2175 from "../../../_runtime/metro/02175__.js";
import TimeParsingUtils from "TimeParsingUtils.tsx";
import _mod11209 from "../../../_runtime/metro/11209__.js";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import LocaleStore from "../user_settings/LocaleStore.tsx";

require = fn;
let items = [_modDef2175.ISO_8601];
let items1 = [
  "YYYYMMDD",
  "YYYY-MM-DD",
  "LL",
  "L",
  "MMMM Do YYYY",
  "MMMM Do YY",
  "MMMM Do, YYYY",
  "MMMM Do, YY",
  "MMMM D YYYY",
  "MMMM D YY",
  "MMMM D, YYYY",
  "MMMM D, YY",
  "MMMM Do YYYY",
  "MMMM Do YY",
  "MMMM Do, YYYY",
  "MMMM Do, YY",
  "MMM D YYYY",
  "MMM D YY",
  "MMM D, YYYY",
  "MMM D, YY",
  "MMM Do YYYY",
  "MMM Do YY",
  "MMM Do, YYYY",
  "MMM Do, YY",
  "MMMM D",
  "MMMM Do",
  "MMM D",
  "MMM Do",
  "D MMMM",
  "Do MMMM",
  "D MMM",
  "Do MMM",
  "dddd",
  "ddd",
];
const items2 = [
  ...items1.flatMap((item) => {
    closure_0 = item;
    const TIME_FORMATS = TimeParsingUtils.TIME_FORMATS;
    return TIME_FORMATS.map((item) => "" + closure_0 + " " + item);
  }),
  ...fn(11208).TIME_FORMATS,
];
HermesBuiltin.arraySpread(new Set(items2), 1);
const size = fn(2);
let result = size.fileFinishedImporting("modules/timestamp_autocomplete/TimestampSuggestionUtils.tsx");

export function preloadTimestampParser() {
  _mod11209;
}
export function queryTimestampSuggestions(arg0) {
  let obj = cloneResult1;
  if (cloneResult1 === undefined) {
    obj = _modDef2175();
  }
  let chronoForLocale = null;
  if ("" !== arg0) {
    chronoForLocale = TimeParsingUtils.getChronoForLocale(LocaleStore.locale);
  }
  let parsed;
  if (chronoForLocale != null) {
    parsed = chronoForLocale.parse(arg0, obj.toDate());
  }
  if (parsed == null) {
    items = [undefined];
    parsed = items;
  }
  const first = _slicedToArray(parsed, 1)[0];
  let start1;
  if (first != null) {
    start1 = first.start;
  }
  let tmp11 = null != start1;
  if (tmp11) {
    let end;
    if (first != null) {
      end = first.end;
    }
    tmp11 = null == end;
  }
  if (tmp11) {
    tmp11 = first.text === arg0;
  }
  const obj3 = _modDef2175;
  if (tmp11) {
    const start = first.start;
    let invalidResult = obj3(start.date());
    let tmp17 = importDefault;
  } else if (tmp3) {
    invalidResult = obj3.invalid();
    tmp17 = importDefault;
  } else {
    invalidResult = obj3(arg0, items, true);
    tmp17 = importDefault;
  }
  let str = invalidResult.creationData().format;
  let cloneResult = invalidResult;
  if (!tmp19) {
    cloneResult = obj.clone();
    str = "YYYYMMDDHHmmss";
  }
  const items1 = [];
  if (cloneResult.isValid()) {
    if (tmp11) {
      let obj6 = cloneResult;
      if (tmp11) {
        const start2 = first.start;
        obj6 = cloneResult;
        if (!start2.isCertain("hour")) {
          const _Math = Math;
          const result = Math.round(cloneResult.valueOf() / 900000) * 900000;
          obj6 = tmp17(2175)(result);
        }
      }
      if (tmp11) {
        const start3 = first.start;
        let isCertainResult = start3.isCertain("weekday");
      } else if (str != null) {
        isCertainResult = str.includes("d");
      }
      if (tmp11) {
        const start4 = first.start;
        let isCertainResult1 = start4.isCertain("day");
        if (!isCertainResult1) {
          const start5 = first.start;
          isCertainResult1 = start5.isCertain("month");
        }
        if (!isCertainResult1) {
          const start6 = first.start;
          isCertainResult1 = start6.isCertain("year");
        }
        let hasItem = isCertainResult1;
      } else if (str != null) {
        hasItem = str.includes("D");
      }
      if (tmp11) {
        const start7 = first.start;
        let isCertainResult2 = start7.isCertain("year");
      } else if (str != null) {
        isCertainResult2 = str.includes("Y");
      }
      if (tmp11) {
        const start8 = first.start;
        let isCertainResult3 = start8.isCertain("second");
      } else if (str != null) {
        isCertainResult3 = str.includes("s");
      }
      const str1 = obj6.unix().toString();
      let str14 = "s";
      if (isCertainResult3) {
        str14 = "S";
      }
      if (!hasItem) {
        if (!isCertainResult) {
          const obj4 = { timestamp: str1, format: null };
          let str15 = "t";
          if (isCertainResult3) {
            str15 = "T";
          }
          const obj5 = { mention: null, description: null };
          obj4.format = str15;
          obj5.mention = obj4;
          const intl = util.intl;
          obj5.description = intl.string(util.t.yHv4oJ);
          items1.push(obj5);
          items1.push({});
          let obj7 = {
            periodType: "day",
            previousName: util.t.ZdDLO0,
            currentName: util.t.mbs4NX,
            nextName: util.t["EqnX/z"],
          };
        }
        if (null == obj7) {
          let obj8 = {};
        } else {
          cloneResult1 = obj.clone();
          cloneResult1.subtract(1, obj7.periodType);
          const cloneResult2 = obj6.clone();
          cloneResult2.add(1, obj7.periodType);
          if (obj6.isSame(obj, obj7.periodType)) {
            const intl4 = util.intl;
            const stringResult = intl4.string(obj7.currentName);
            let stringResult2 = stringResult;
            if (obj6.isSameOrBefore(obj)) {
              const intl5 = util.intl;
              let stringResult1 = intl5.string(obj7.nextName);
              stringResult2 = stringResult;
            }
          } else if (obj6.isSame(cloneResult1, obj7.periodType)) {
            const intl2 = util.intl;
            stringResult2 = intl2.string(obj7.previousName);
            const intl3 = util.intl;
            stringResult1 = intl3.string(obj7.currentName);
          }
          let str17;
          if (null != stringResult1) {
            str17 = cloneResult2.unix().toString();
            const str16 = cloneResult2.unix();
          }
          obj8 = { adjustedTimestamp: str17, adjustedDescription: stringResult1, unadjustedDescription: stringResult2 };
        }
        ({ adjustedTimestamp, unadjustedDescription } = obj8);
        if (null != adjustedTimestamp) {
          const obj9 = { mention: null, description: null };
          const obj10 = { timestamp: adjustedTimestamp, format: str14 };
          obj9.mention = obj10;
          obj9.description = tmp39;
          items1.push(obj9);
          const obj11 = { mention: null };
          const obj12 = { timestamp: adjustedTimestamp, format: "f" };
          obj11.mention = obj12;
          items1.push(obj11);
          const obj13 = { mention: null };
          const obj14 = { timestamp: adjustedTimestamp, format: "F" };
          obj13.mention = obj14;
          items1.push(obj13);
          const obj15 = { mention: null };
          const obj16 = { timestamp: adjustedTimestamp, format: "R" };
          obj15.mention = obj16;
          items1.push(obj15);
          items1.push({});
        }
        const obj17 = { mention: null, description: null };
        const obj18 = { timestamp: str1, format: str14 };
        obj17.mention = obj18;
        obj17.description = unadjustedDescription;
        items1.push(obj17);
        const obj19 = { mention: null };
        const obj20 = { timestamp: str1, format: "f" };
        obj19.mention = obj20;
        items1.push(obj19);
        const obj21 = { mention: null };
        const obj22 = { timestamp: str1, format: "F" };
        obj21.mention = obj22;
        items1.push(obj21);
        const obj23 = { mention: null };
        const obj24 = { timestamp: str1, format: "R" };
        obj23.mention = obj24;
        items1.push(obj23);
      }
      if (isCertainResult) {
        if (!hasItem) {
          const obj25 = {
            periodType: "week",
            previousName: util.t["4uTwgO"],
            currentName: util.t["6YiNaP"],
            nextName: util.t.HE4jqH,
          };
          obj7 = obj25;
        }
      }
      if (!isCertainResult2) {
        const obj26 = {
          periodType: "year",
          previousName: util.t.R7VMEE,
          currentName: util.t["U8lK/J"],
          nextName: util.t.OppVVE,
        };
        obj7 = obj26;
      }
      const str13 = obj6.unix();
    }
  }
  return items1;
}
