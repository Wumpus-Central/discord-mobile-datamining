// === Module 19919: ConjurePerfTraceCategories ===

// Module 19919 (ConjurePerfTraceCategories)
import ConjurePerfTraceAgentCategories from "ConjurePerfTraceAgentCategories" /* 19920 */;
import ConjurePerfTraceLaunchCategories from "ConjurePerfTraceLaunchCategories" /* 19921 */;
import size from "module_2" /* 2 */;

const obj = { agent: ConjurePerfTraceAgentCategories.AGENT_CATEGORY_SET, launch: ConjurePerfTraceLaunchCategories.LAUNCH_CATEGORY_SET };
const result = size.fileFinishedImporting("modules/conjure/debug/perf_trace/ConjurePerfTraceCategories.tsx");

export function perfTraceCategorySet(trace) {
  return obj[trace.category_set];
}