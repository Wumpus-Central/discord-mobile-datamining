// === Module 19863: ConjurePerfTraceCategories ===

// Module 19863 (ConjurePerfTraceCategories)
import ConjurePerfTraceAgentCategories from "ConjurePerfTraceAgentCategories" /* 19864 */;
import ConjurePerfTraceLaunchCategories from "ConjurePerfTraceLaunchCategories" /* 19865 */;
import size from "module_2" /* 2 */;

const obj = { agent: ConjurePerfTraceAgentCategories.AGENT_CATEGORY_SET, launch: ConjurePerfTraceLaunchCategories.LAUNCH_CATEGORY_SET };
const result = size.fileFinishedImporting("modules/conjure/debug/perf_trace/ConjurePerfTraceCategories.tsx");

export function perfTraceCategorySet(trace) {
  return obj[trace.category_set];
}