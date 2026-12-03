// discord_app/modules/conjure/debug/perf_trace/ConjurePerfTraceStats.tsx
import ConjurePerfTraceLayout from "ConjurePerfTraceLayout.tsx";
import ConjurePerfTraceCategories from "ConjurePerfTraceCategories.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

function categoryTotals(item, perfTraceCategorySetResult) {
  const map = new Map();
  const iter = item.spans[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let obj4 = ConjurePerfTraceLayout;
    let categorizeResult = perfTraceCategorySetResult.categorize(nextResult, obj4.describePerfSpan(nextResult).service);
    let num = perfSpanSelfTimesResult.get(nextResult.id);
    if (num == null) {
      num = 0;
    }
    let tmp5 = num;
    let num2 = map.get(categorizeResult);
    if (num2 == null) {
      num2 = 0;
    }
    let result = map.set(categorizeResult, num2 + tmp5);
    continue;
  }
  const categories = perfTraceCategorySetResult.categories;
  return categories.map((id) => {
    id = id.id;
    const obj = { category: id, ms: null };
    let num = map.get(id);
    if (num == null) {
      num = 0;
    }
    obj.ms = num;
    return obj;
  });
}
let result = size.fileFinishedImporting("modules/conjure/debug/perf_trace/ConjurePerfTraceStats.tsx");

export function perfTraceStats(trace) {
  const perfTraceCategorySetResult = ConjurePerfTraceCategories.perfTraceCategorySet(trace);
  const arr = categoryTotals(trace, perfTraceCategorySetResult);
  let summaryResult = null;
  if (null != perfTraceCategorySetResult.summary) {
    items = [trace];
    summaryResult = perfTraceCategorySetResult.summary(items);
  }
  return {
    categorySet: perfTraceCategorySetResult,
    categories: arr,
    busyMs: arr.reduce((acc, ms) => acc + ms.ms, 0),
    summary: summaryResult,
  };
}
export function sumPerfTraceStats(AGENT_CATEGORY_SET, memo) {
  closure_0 = AGENT_CATEGORY_SET;
  const mapped = memo.map((item) => categoryTotals(item, closure_0));
  const categories = AGENT_CATEGORY_SET.categories;
  const mapped1 = categories.map((category, index) => {
    closure_0 = index;
    return { category: category.id, ms: mapped.reduce((acc, item) => acc + item[closure_0].ms, 0) };
  });
  let summaryResult = null;
  const reduced = mapped.reduce((acc, arr) => acc + arr.reduce((acc, ms) => acc + ms.ms, 0), 0);
  if (null != AGENT_CATEGORY_SET.summary) {
    summaryResult = AGENT_CATEGORY_SET.summary(memo);
  }
  return { categorySet: AGENT_CATEGORY_SET, categories: mapped1, busyMs: reduced, summary: summaryResult };
}
