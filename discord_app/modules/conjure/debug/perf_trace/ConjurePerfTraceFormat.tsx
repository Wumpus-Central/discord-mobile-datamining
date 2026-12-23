// discord_app/modules/conjure/debug/perf_trace/ConjurePerfTraceFormat.tsx
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import ConjurePerfTraceLayout from "ConjurePerfTraceLayout.tsx";
import ConjurePerfTraceRounding from "ConjurePerfTraceRounding.tsx";
import ConjureTimeFormat from "../ConjureTimeFormat.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";

require = fn;
function formatPerfMs(start) {
  const roundPerfMsResult = ConjurePerfTraceRounding.roundPerfMs(start);
  if (roundPerfMsResult < 1000) {
    const _HermesInternal2 = HermesInternal;
    let combined = "" + roundPerfMsResult + "ms";
  } else {
    const result = roundPerfMsResult / 1000;
    const _HermesInternal = HermesInternal;
    combined = "" + result.toFixed(1) + "s";
  }
  return combined;
}
function perfNodeDuration(node) {
  if (node.count > 1) {
    let totalMs = node.totalMs;
  } else {
    totalMs = node.end - node.start;
  }
  const roundPerfMsResult = ConjurePerfTraceRounding.roundPerfMs(totalMs);
  if (roundPerfMsResult < 1000) {
    const _HermesInternal2 = HermesInternal;
    let combined = "" + roundPerfMsResult + "ms";
  } else {
    const result = roundPerfMsResult / 1000;
    const _HermesInternal = HermesInternal;
    combined = "" + result.toFixed(1) + "s";
  }
  return combined;
}
function sectionFor(service, str) {
  str = "Arguments";
  if ("args" !== str) {
    str = "Arguments";
    if (!str.startsWith("arg ")) {
      let str5 = "Result";
      if ("result" !== str) {
        str5 = "Result";
        if ("result_chars" !== str) {
          let str7 = "Details";
          if ("model" === service.service) {
            str7 = "Usage";
          }
          str5 = str7;
        }
      }
      str = str5;
    }
  }
  return str;
}
function detail(Start, value) {
  const obj = { label: Start, value, block: null };
  let hasItem = value.length > 80;
  if (!hasItem) {
    hasItem = value.includes("\n");
  }
  obj.block = hasItem;
  return obj;
}
function formatUsd(toFixed) {
  let num = 2;
  if (toFixed < 1) {
    num = 3;
  }
  return "$" + toFixed.toFixed(num);
}
const set = new Set(["queue_ms", "dns_ms", "connect_ms", "tls_ms", "request_ms", "download_ms"]);
let closure_7 = ["Arguments", "Result", "Usage", "Details"];
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/debug/perf_trace/ConjurePerfTraceFormat.tsx");

export const PERF_STATUS_LABELS = { running: "Running", ok: "Done", error: "Failed" };
export function formatDuration(arg0) {
  if (arg0 < 1000) {
    const _HermesInternal2 = HermesInternal;
    let combined = "" + arg0 + "ms";
  } else {
    const result = arg0 / 1000;
    const _HermesInternal = HermesInternal;
    combined = "" + result.toFixed(1) + "s";
  }
  return combined;
}
export function formatTokens(reduced1) {
  if (reduced1 < 1000) {
    const _String = String;
    return String(reduced1);
  } else if (reduced1 >= 1000000) {
    const result = reduced1 / 1000000;
    const _HermesInternal2 = HermesInternal;
    return "" + result.toFixed(1) + "M";
  } else {
    const result1 = reduced1 / 1000;
    if (result1 < 10) {
      let toFixedResult = result1.toFixed(1);
    } else {
      const _Math = Math;
      toFixedResult = Math.round(result1);
    }
    const _HermesInternal = HermesInternal;
    return "" + toFixedResult + "k";
  }
}
export { formatPerfMs };
export function formatSpanCount(reduced, arg1) {
  let str = arg1;
  if (arg1 === undefined) {
    str = "span";
  }
  let str2 = "s";
  if (1 === reduced) {
    str2 = "";
  }
  return "" + reduced + " " + str + str2;
}
export { perfNodeDuration };
export function perfNodeTimeLabel(marker) {
  if (marker.marker) {
    const roundPerfMsResult = ConjurePerfTraceRounding.roundPerfMs(marker.start);
    if (roundPerfMsResult < 1000) {
      const _HermesInternal4 = HermesInternal;
      let combined = "" + roundPerfMsResult + "ms";
    } else {
      const result = roundPerfMsResult / 1000;
      const _HermesInternal3 = HermesInternal;
      combined = "" + result.toFixed(1) + "s";
    }
    const _HermesInternal5 = HermesInternal;
    const combined1 = "at " + combined;
  } else {
    if (marker.count > 1) {
      let totalMs = marker.totalMs;
    } else {
      totalMs = marker.end - marker.start;
    }
    const roundPerfMsResult1 = ConjurePerfTraceRounding.roundPerfMs(totalMs);
    if (roundPerfMsResult1 < 1000) {
      const _HermesInternal2 = HermesInternal;
      let combined2 = "" + roundPerfMsResult1 + "ms";
    } else {
      const result1 = roundPerfMsResult1 / 1000;
      const _HermesInternal = HermesInternal;
      combined2 = "" + result1.toFixed(1) + "s";
    }
    return combined2;
  }
}
export function perfSmallerLabel(row) {
  const intl = util.intl;
  return intl.formatToPlainString(_modDef4499.nGUkob, { count: row.count });
}
export function perfTickLabel(totalMs) {
  if (0 === totalMs) {
    return "0";
  } else {
    const roundPerfMsResult = ConjurePerfTraceRounding.roundPerfMs(totalMs);
    if (roundPerfMsResult < 1000) {
      const _HermesInternal2 = HermesInternal;
      let combined = "" + roundPerfMsResult + "ms";
    } else {
      const result = roundPerfMsResult / 1000;
      const _HermesInternal = HermesInternal;
      combined = "" + result.toFixed(1) + "s";
    }
  }
}
export function perfNodeSections(node) {
  items = [detail("Start", "+" + formatPerfMs(node.start))];
  if (!node.marker) {
    items.push(detail("Duration", perfNodeDuration(node)));
  }
  if (node.count > 1) {
    const _String = String;
    const tmp2Result = detail("Calls", String(node.count));
    items.push(
      tmp2Result,
      detail("Longest call", formatPerfMs(node.maxMs)),
      detail("Spread over", formatPerfMs(node.end - node.start)),
    );
    const tmp2Result2 = detail("Longest call", formatPerfMs(node.maxMs));
  } else if (node.children.length > 0) {
    const tmp3Result = formatPerfMs(node.selfMs);
    let combined = tmp3Result;
    if (null != node.span.requestTiming) {
      const _HermesInternal = HermesInternal;
      combined = "" + tmp3Result + " outside visible child calls";
    }
    items.push(detail("Self time", combined));
  }
  const waits_on = node.span.waits_on;
  if (null != waits_on) {
    const _HermesInternal2 = HermesInternal;
    items.push(detail("Waited on", "" + waits_on.span_name + " in " + waits_on.trace_name));
  }
  let str11 = null;
  if (node.parallel) {
    str11 = "ran in parallel with a sibling";
  }
  const items1 = [str11, ,];
  let str12 = null;
  if (node.running) {
    str12 = "still running";
  }
  items1[1] = str12;
  let str13 = null;
  if (node.outlivedParent) {
    str13 = "outlived its parent";
  }
  items1[2] = str13;
  const found = items1.filter((item) => null != item);
  if (found.length > 0) {
    items.push(detail("Notes", found.join(", ")));
  }
  if (null != node.span.error) {
    items.push(detail("Error", node.span.error));
  }
  const map = new Map();
  const merged = Object.assign(node.span.attrs);
  let details = null;
  if (1 === node.count) {
    details = node.span.details;
  }
  const merged1 = Object.assign(details);
  const entries = Object.entries({});
  while (tmp23 !== undefined) {
    let tmp26 = _slicedToArray(tmp24, 2);
    [str17, tmp27] = tmp26;
    if (null == node.span.requestTiming) {
      let tmp32 = sectionFor(node, str17);
      if ("cost_usd" === str17) {
        let _Number = Number;
        let StringResult = formatUsd(Number(tmp27));
      } else {
        let _String2 = String;
        StringResult = String(tmp27);
      }
      let tmp37 = StringResult;
      let items4 = map.get(tmp32);
      if (items4 == null) {
        items4 = [];
      }
      let items2 = [];
      let arraySpreadResult = HermesBuiltin.arraySpread(items4, 0);
      items2[arraySpreadResult] = detail(str17.replace(/_/g, " "), tmp37);
      let result = map.set(tmp32, items2);
    }
    continue;
  }
  const items3 = [
    { title: null, rows: items },
    ...closure_7.flatMap((title) => {
      value = map.get(title);
      if (null == value) {
        items = [];
      } else {
        const obj = { title, rows: value };
        items = [obj];
      }
      return items;
    }),
  ];
  return items3;
}
export function perfCategoryTotal(categories, id) {
  closure_0 = id;
  categories = categories.categories;
  const found = categories.find((category) => category.category === closure_0);
  let num;
  if (found != null) {
    num = found.ms;
  }
  if (num == null) {
    num = 0;
  }
  let tmp2 = null;
  if (0 !== num) {
    tmp2 = null;
    if (0 !== categories.busyMs) {
      let str6 = globalThis;
      const _Math = Math;
      const rounded = Math.round((num / categories.busyMs) * 100);
      const roundPerfMsResult = ConjurePerfTraceRounding.roundPerfMs(num);
      if (roundPerfMsResult < 1000) {
        let combined = "" + roundPerfMsResult + "ms";
      } else {
        const result = roundPerfMsResult / 1000;
        const _HermesInternal = HermesInternal;
        combined = "" + result.toFixed(1) + "s";
      }
      str6 = "";
      const combined1 = "" + rounded + "% \u00B7 " + combined;
    }
  }
  return tmp2;
}
export { formatUsd };
export function perfTraceDuration(trace) {
  if (null != trace.headline) {
    const label = trace.headline.label;
    const result = trace.headline.ms / 1000;
    const _HermesInternal2 = HermesInternal;
    return "" + label + " " + result.toFixed(2) + "s";
  } else {
    const perfTraceRootResult = ConjurePerfTraceLayout.perfTraceRoot(trace);
    let end;
    if (perfTraceRootResult != null) {
      end = perfTraceRootResult.end;
    }
    if (null != end) {
      const result1 = end / 1000;
      const _HermesInternal = HermesInternal;
      let str = "" + result1.toFixed(2) + "s";
    } else {
      str = "still running";
      if (tmp5Result.perfTraceInterrupted(trace)) {
        str = "interrupted";
      }
      tmp5Result = ConjurePerfTraceLayout;
    }
    return str;
  }
}
export function perfTraceSummary(trace) {
  if ("launch" === trace.category_set) {
    const spans = trace.spans;
    let length = spans.filter((browserPhase) => !browserPhase.browserPhase).length;
  } else {
    length = trace.spans.length;
  }
  const obj = ConjureTimeFormat;
  let str = obj.formatClockTime(new Date(trace.started_at).toISOString());
  if (str == null) {
    str = "";
  }
  items = [str, ,];
  let str2 = "s";
  if (1 === length) {
    str2 = "";
  }
  items[1] = "" + length + " " + "span" + str2;
  const date = new Date(trace.started_at);
  const tmpResult = ConjurePerfTraceLayout;
  const perfTraceRootResult = ConjurePerfTraceLayout.perfTraceRoot(trace);
  let attrs;
  if (perfTraceRootResult != null) {
    attrs = perfTraceRootResult.attrs;
  }
  items[2] = tmpResult.formatSpanAttrs(attrs);
  const found = items.filter((item) => "" !== item);
  return found.join(" \u00B7 ");
}
