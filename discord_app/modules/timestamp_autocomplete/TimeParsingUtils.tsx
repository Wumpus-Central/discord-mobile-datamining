// discord_app/modules/timestamp_autocomplete/TimeParsingUtils.tsx
import _modDef2175 from "../../../_runtime/metro/02175__.js";
import _mod11247 from "../../../_runtime/metro/11247__.js";
import _slicedToArray from "../../../_runtime/metro/00032__.js";

require = fn;
function getChronoForLocale(locale) {
  const tmp = _mod11247;
  const formatted = locale.toLowerCase();
  if ("en" !== formatted) {
    if ("en-us" !== formatted) {
      if ("en-gb" === formatted) {
        let GB = tmp.en.GB;
      } else if ("de" === formatted) {
        GB = tmp.de;
      } else if ("fr" === formatted) {
        GB = tmp.fr;
      } else if ("ja" === formatted) {
        GB = tmp.ja;
      } else if ("nl" === formatted) {
        GB = tmp.nl;
      } else if ("ru" === formatted) {
        GB = tmp.ru;
      } else if ("it" === formatted) {
        GB = tmp.it;
      } else if ("uk" === formatted) {
        GB = tmp.uk;
      } else if ("zh-cn" === formatted) {
        GB = tmp.zh.hans;
      } else if ("zh-tw" === formatted) {
        GB = tmp.zh.hant;
      } else {
        if ("sv" !== formatted) {
          if (!formatted.startsWith("sv-")) {
            if ("pt" !== formatted) {
              if (!formatted.startsWith("pt-")) {
                if ("es" === formatted) {
                  GB = tmp.es;
                } else {
                  GB = null;
                }
              }
            }
            GB = tmp.pt;
          }
        }
        GB = tmp.sv;
      }
    }
    return GB;
  }
  GB = tmp.en;
}
function parseTime(formatResult, toDate) {
  let localeResult = locale;
  if (locale === undefined) {
    localeResult = _modDef2175.locale();
  }
  let start;
  const trimmed = formatResult.trim();
  if ("" !== trimmed) {
    const obj10 = getChronoForLocale(localeResult);
    let parsed;
    if (obj10 != null) {
      parsed = obj10.parse(trimmed, toDate.toDate());
    }
    if (parsed == null) {
      parsed = [];
    }
    const first = _slicedToArray(parsed, 1)[0];
    if (null != first) {
      if (first.text === trimmed) {
        if (null == first.end) {
          start = first.start;
          items = ["day", "month", "year", "weekday"];
          if (start.isCertain("hour")) {
            if (!someResult) {
              const isCertainResult = start.isCertain("second");
              const date = {
                year: toDate.year(),
                month: toDate.month(),
                date: toDate.date(),
                hour: start.get("hour"),
                minute: null,
                second: null,
              };
              let num3 = start.get("minute");
              if (num3 == null) {
                num3 = 0;
              }
              date.minute = num3;
              let num4 = 0;
              if (isCertainResult) {
                let num5 = start.get("second");
                if (num5 == null) {
                  num5 = 0;
                }
                num4 = num5;
              }
              const obj3 = { time: null, hasSeconds: null };
              date.second = num4;
              obj3.time = _modDef2175.utc(date);
              obj3.hasSeconds = isCertainResult;
              return obj3;
            }
          }
          someResult = items.some((item) => start.isCertain(item));
        }
      }
    }
    const mapped = items.map((item) => "YYYY-MM-DD " + item);
    const _HermesInternal = HermesInternal;
    const utcResult = _modDef2175.utc("" + toDate.format("YYYY-MM-DD") + " " + trimmed, mapped, true);
    if (utcResult.isValid()) {
      const tmp9Result = _modDef2175;
      if (_slicedToArray(utcResult.parsingFlags().parsedDateParts, 4)[3] !== durationResult.asHours()) {
        const format = utcResult.creationData().format;
        const obj4 = { time: utcResult, hasSeconds: null };
        let hasItem = typeof format === "string";
        if (typeof format === "string") {
          hasItem = format.includes("s");
        }
        obj4.hasSeconds = hasItem;
        return obj4;
      }
      durationResult = _modDef2175.duration(1, "day");
    }
  }
}
let items = [
  "h:mm:ssa",
  "h:mm:ss a",
  "H:mm:ss",
  "HH:mm:ss",
  "H.mm.ss",
  "HH.mm.ss",
  "h:mma",
  "h:mm a",
  "H:mm",
  "HH:mm",
  "H.mm",
  "HH.mm",
  "Hmm",
  "HHmm",
  "H:",
  "HH:",
  "H:m",
  "HH:m",
  "hmma",
  "ha",
  "h a",
  "H",
  "HH",
  "LT",
  "LTS",
];
let closure_7 = ["H", "HH", "Hmm", "HHmm", "H:", "HH:", "H:m", "HH:m", "H:mm", "HH:mm"];
const size = fn(2);
let result = size.fileFinishedImporting("modules/timestamp_autocomplete/TimeParsingUtils.tsx");

export const TIME_FORMATS = items;
export { getChronoForLocale };
export { parseTime };
export function parseTimeOnDay(format, formatResult) {
  let flag = arg2;
  if (arg2 === undefined) {
    flag = true;
  }
  const tmp = parseTime(formatResult, format);
  if (null != tmp) {
    const time = tmp.time;
    if (!flag) {
      time.second(0);
    }
    formatResult = format.format("HH:mm:ss");
    if (formatResult === time.format("HH:mm:ss")) {
      return format.clone();
    } else {
      const tmp7 = _modDef2175;
      const _HermesInternal = HermesInternal;
      const tmp7Result = tmp7(
        "" + format.format("YYYY-MM-DD") + " " + time.format("HH:mm:ss"),
        "YYYY-MM-DD HH:mm:ss",
        true,
      );
      if (tmp7Result.isValid()) {
        if (formatResult2 === time.format("HH:mm:ss")) {
          return tmp7Result;
        }
        formatResult2 = tmp7Result.format("HH:mm:ss");
      }
      const formatResult1 = format.format("YYYY-MM-DD");
    }
  }
}
export function parseTimeCandidatesOnDay(format, formatResult, arg2, arg3) {
  closure_0 = format;
  importDefault = arg2;
  const utcResult = _modDef2175.utc(formatResult.trim(), closure_7, true);
  dependencyMap = utcResult;
  const tmp3 = str2(utcResult.parsingFlags().parsedDateParts, 4)[3];
  if (arg3) {
    if (utcResult.isValid()) {
      if (null != tmp3) {
        if (tmp3 <= 12) {
          const result = utcResult.hour() % 12;
          items = [result, result + 12];
          let flatMapResult = items.flatMap((item) => {
            const cloneResult = utcResult.clone();
            let flag = closure_1;
            const hourResult = utcResult.clone().hour(item);
            if (closure_1 === undefined) {
              flag = true;
            }
            const tmp2 = parseTime(utcResult.clone().hour(item).format("HH:mm"), closure_0);
            let cloneResult1;
            if (null != tmp2) {
              const time = tmp2.time;
              if (!flag) {
                time.second(0);
              }
              if (formatResult1 === time.format("HH:mm:ss")) {
                cloneResult1 = closure_0.clone();
              } else {
                const tmp9 = _modDef2175;
                const _HermesInternal = HermesInternal;
                const tmp9Result = tmp9(
                  "" + closure_0.format("YYYY-MM-DD") + " " + time.format("HH:mm:ss"),
                  "YYYY-MM-DD HH:mm:ss",
                  true,
                );
                if (tmp9Result.isValid()) {
                  if (formatResult3 === time.format("HH:mm:ss")) {
                    cloneResult1 = tmp9Result;
                  }
                  formatResult3 = tmp9Result.format("HH:mm:ss");
                }
                const formatResult2 = closure_0.format("YYYY-MM-DD");
              }
              formatResult1 = closure_0.format("HH:mm:ss");
            }
            if (null == cloneResult1) {
              items = [];
            } else {
              items = [cloneResult1];
            }
            return items;
          });
        }
        str2 = "minute";
        if (arg2) {
          str2 = "second";
        }
        let found = flatMapResult.find((isSameOrAfter) => isSameOrAfter.isSameOrAfter(closure_0, str2));
        if (found == null) {
          found = flatMapResult[0];
        }
        const obj2 = { times: flatMapResult, preferred: found };
        return obj2;
      }
    }
  }
  let flag = arg2;
  if (arg2 === undefined) {
    flag = true;
  }
  const tmp5 = parseTime(formatResult, format);
  let cloneResult;
  if (null != tmp5) {
    let time = tmp5.time;
    if (!flag) {
      time.second(0);
    }
    formatResult = format.format("HH:mm:ss");
    if (formatResult === time.format("HH:mm:ss")) {
      cloneResult = format.clone();
    } else {
      const tmpResult = _modDef2175;
      let _HermesInternal = HermesInternal;
      const tmpResultResult = tmpResult(
        "" + format.format("YYYY-MM-DD") + " " + time.format("HH:mm:ss"),
        "YYYY-MM-DD HH:mm:ss",
        true,
      );
      if (tmpResultResult.isValid()) {
        if (formatResult2 === time.format("HH:mm:ss")) {
          cloneResult = tmpResultResult;
        }
        formatResult2 = tmpResultResult.format("HH:mm:ss");
      }
      let formatResult1 = format.format("YYYY-MM-DD");
    }
  }
  if (null == cloneResult) {
    flatMapResult = [];
  } else {
    flatMapResult = [cloneResult];
  }
}
