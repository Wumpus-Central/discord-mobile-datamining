// === Module 19520: ConjurePerfTraceCategories ===

// Module 19520 (ConjurePerfTraceCategories)
import ConjurePerfTraceAgentCategories from "ConjurePerfTraceAgentCategories" /* 19521 */;
import ConjurePerfTraceLaunchCategories from "ConjurePerfTraceLaunchCategories" /* 19522 */;
import size from "module_2" /* 2 */;

const obj = { agent: ConjurePerfTraceAgentCategories.AGENT_CATEGORY_SET, launch: ConjurePerfTraceLaunchCategories.LAUNCH_CATEGORY_SET };
const result = size.fileFinishedImporting("modules/conjure/debug/perf_trace/ConjurePerfTraceCategories.tsx");

export function perfTraceCategorySet(trace) {
  return obj[trace.category_set];
}